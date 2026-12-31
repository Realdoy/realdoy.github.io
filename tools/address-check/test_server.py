import io, json, threading, time, unittest, urllib.error, urllib.request
from http.server import ThreadingHTTPServer
from unittest import mock
import server as s


class Reset(unittest.TestCase):
    def setUp(self):
        for d in (s.cache, s.paused, s.proved):
            d.clear()
        for l in (s.visitors, *s.registries.values()):
            l.seen.clear()
        p = mock.patch.object(s, "in_dns", return_value=False); p.start(); self.addCleanup(p.stop)
        p = mock.patch("builtins.print"); self.printed = p.start(); self.addCleanup(p.stop)


class Registries(Reset):
    def says(self, text, domain):
        with mock.patch.object(s, "talk", return_value=text) as t:
            return s.look_up(domain), t

    def test_lu(self):
        for kind, want in (("FREE", "free"), ("ACTIVE", "taken"), ("ACTIVE, ON HOLD", "taken"),
                           ("RESERVED", "blocked"), ("RESERVED,PENDING_DELETE", "blocked")):
            self.assertEqual(self.says(f"% hi\r\ndomainname:   abc.lu\r\ndomaintype:   {kind}\r\n", "abc.lu")[0], want)

    def test_lu_no_such_domain(self):
        real = "% legal notice\n%\n% WHOIS abc.lu\n% No such domain\n"
        self.assertEqual(self.says(real, "abc.lu")[0], "free")
        self.assertEqual(self.says(real, "abd.lu")[0], "unknown")

    def test_lu_limit_is_not_free_and_pauses(self):
        self.assertEqual(self.says("% Too many queries, wait 60 seconds", "abc.lu")[0], "unknown")
        found, talk = self.says("domainname: abd.lu\ndomaintype: FREE", "abd.lu")
        self.assertEqual(found, "unknown"); talk.assert_not_called()

    def test_empty_or_other_name(self):
        self.assertEqual(self.says("", "abc.lu")[0], "unknown")
        s.paused.clear()
        self.assertEqual(self.says("domainname: other.lu\ndomaintype: FREE", "abc.lu")[0], "unknown")

    def test_be(self):
        for status, want in (("AVAILABLE", "free"), ("NOT AVAILABLE", "taken"), ("NOT ALLOWED", "blocked")):
            self.assertEqual(self.says(f"% .be\n%% RC=0\nDomain:\tabc.be\r\nStatus:\t{status}\r\n", "abc.be")[0], want)
        self.assertEqual(self.says("%% RC=-2\n", "abc.be")[0], "unknown")

    def test_network_down(self):
        with mock.patch.object(s, "talk", side_effect=OSError), mock.patch.object(s, "rdap", side_effect=OSError):
            for d in ("abc.lu", "abc.be", "abc.com", "abc.fr"):
                self.assertEqual(s.look_up(d), "unknown")

    def test_name_never_printed(self):
        with mock.patch.object(s, "talk", side_effect=OSError("secretname")):
            s.look_up("secretname.lu")
        self.assertNotIn("secretname", str(self.printed.call_args_list))

    def test_rdap(self):
        answers = {"verisign.com": (200, "verisign.com"), "used.com": (200, "used.com"), "abc.com": (404, "")}
        with mock.patch.object(s, "rdap", side_effect=lambda u: answers[u.rsplit("/", 1)[1]]):
            self.assertEqual(s.look_up("used.com"), "taken")
            self.assertEqual(s.look_up("abc.com"), "free")

    def test_rdap_404_for_everything(self):
        with mock.patch.object(s, "rdap", return_value=(404, "")):
            self.assertEqual(s.look_up("abc.com"), "unknown")

    def test_rdap_http(self):
        def err(code):
            return urllib.error.HTTPError("u", code, "", {}, io.BytesIO())
        for code in (400, 429, 500, 503):
            with mock.patch("urllib.request.urlopen", side_effect=err(code)), self.assertRaises(s.Unsure):
                s.rdap("https://x/")
        with mock.patch("urllib.request.urlopen", side_effect=err(404)):
            self.assertEqual(s.rdap("https://x/"), (404, ""))

    def test_dns_first_and_only_taken(self):
        self.assertEqual(s.look_up("abc.de"), "unknown")
        self.assertEqual(s.look_up("abc.eu"), "unknown")
        s.in_dns.return_value = True
        with mock.patch.object(s, "talk") as talk:
            self.assertEqual(s.look_up("abc.de"), "taken")
            self.assertEqual(s.look_up("abc.lu"), "taken")
            talk.assert_not_called()


class Dns(unittest.TestCase):
    def answer(self, kinds, flags=0x8180, number=None):
        q = b"\3abc\2lu\0\0\2\0\1"
        def recv(_):
            sent = sock.send.call_args[0][0]
            body = b"".join(b"\xc0\x0c" + s.struct.pack(">HHIH", k, 1, 60, 4) + b"\1a\xc0\x0c" for k in kinds)
            return (number or sent[:2]) + s.struct.pack(">HHHHH", flags, 1, len(kinds), 0, 0) + q + body
        sock = mock.MagicMock(); sock.__enter__.return_value = sock; sock.recv.side_effect = recv
        with mock.patch.object(s.socket, "socket", return_value=sock):
            return s.in_dns("abc.lu")

    def test_dns(self):
        self.assertTrue(self.answer([2, 2]))
        self.assertTrue(self.answer([5, 2]))
        self.assertFalse(self.answer([]))
        self.assertFalse(self.answer([5]))
        self.assertFalse(self.answer([2], flags=0x8183))
        self.assertFalse(self.answer([2], number=b"\0\0\0"))


class Web(Reset):
    def setUp(self):
        super().setUp()
        p = mock.patch.object(s, "look_up", side_effect=lambda d: "free" if d.endswith("lu") else "taken")
        self.look = p.start(); self.addCleanup(p.stop)
        self.web = ThreadingHTTPServer(("127.0.0.1", 0), s.Handler)
        threading.Thread(target=self.web.serve_forever, daemon=True).start()
        self.addCleanup(self.web.server_close); self.addCleanup(self.web.shutdown)

    def get(self, query):
        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
        try:
            with opener.open(f"http://127.0.0.1:{self.web.server_port}/api/address?{query}") as r:
                return r.status, json.load(r)
        except urllib.error.HTTPError as e:
            return e.code, json.load(e)

    def test_answer_and_memory(self):
        code, body = self.get("name=my-bakery")
        self.assertEqual((code, len(body["results"])), (200, 6))
        self.assertEqual(body["results"][0], {"domain": "my-bakery.lu", "state": "free"})
        self.get("name=my-bakery")
        self.assertEqual(self.look.call_count, 6)

    def test_bad_names(self):
        for bad in ("", "ab", "-abc", "abc-", "a.lu", "ABC", "xn--abc", "a" * 64, "abc%0D%0Aevil", "abc%0A", "b%C3%A9b%C3%A9"):
            self.assertEqual(self.get("name=" + bad)[0], 400, bad)
        self.look.assert_not_called()
        self.assertEqual(self.get("name=" + "a" * 63)[0], 200)

    def test_visitor_limit(self):
        self.assertEqual([self.get("name=abc")[0] for _ in range(16)], [200] * 15 + [429])


if __name__ == "__main__":
    unittest.main()
