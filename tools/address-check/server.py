"""Is a web address still free? Small lookup service for seek.lu. Python 3.11+, no packages.

GET /api/address?name=mybakery  ->  {"name": "mybakery", "results": [{"domain": "mybakery.lu", "state": "free"}, ...]}

States: free      the registry itself said nobody has it
        taken     the registry said so, or the address has name servers in the DNS
        blocked   the registry doesn't hand it out (reserved, in quarantine)
        unknown   everything else: no answer, an odd answer, a limit, or a registry we don't ask

Only a clear answer from a registry may become "free". See README.md for the registries' rules.
Typed names are kept in memory for a few minutes and never logged.
"""
import json, os, re, secrets, socket, struct, threading, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor, TimeoutError as Late
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit

TLDS = ("lu", "com", "eu", "de", "fr", "be")
NAME = re.compile(r"(?!..--)[a-z0-9](?:[a-z0-9-]{1,61}[a-z0-9])\Z")
WAIT = 4                                   # seconds for one question to a registry
KEEP = {"free": 120, "taken": 900, "blocked": 900, "unknown": 20}


class Unsure(Exception):
    """The registry gave no clear answer. pause: leave it alone for that many seconds."""
    def __init__(self, why, pause=0):
        super().__init__(why)
        self.pause = pause


def talk(host, port, line):
    end = time.monotonic() + WAIT
    with socket.create_connection((host, port), WAIT) as s:
        s.sendall(line.encode() + b"\r\n")
        data = b""
        while len(data) < 65536:
            left = end - time.monotonic()
            if left <= 0:
                raise TimeoutError
            s.settimeout(left)
            part = s.recv(4096)
            if not part:
                break
            data += part
    return data.decode("latin-1")


def field(text, key):
    m = re.search(rf"^{key}:[ \t]*(.+?)\s*$", text, re.I | re.M)
    return m[1].upper() if m else ""


def ask_lu(domain):
    text = talk("whois.dns.lu", 43, domain)
    if field(text, "domainname") not in ("", domain.upper()):
        raise Unsure("answer for another name")
    kind = field(text, "domaintype")
    if kind == "FREE":
        return "free"
    if kind.startswith("ACTIVE"):
        return "taken"
    if kind.startswith("RESERVED"):
        return "blocked"
    if (re.search(rf"^% WHOIS {re.escape(domain)}\s*$", text, re.I | re.M)
            and re.search(r"^% No such domain\s*$", text, re.I | re.M)):
        return "free"
    # Too many questions doubles the waiting time, so stay away for a while.
    raise Unsure("no status in the answer", 900)


def ask_be(domain):
    text = talk("das.dns.be", 4343, domain)
    if field(text, "domain") != domain.upper():
        raise Unsure("no status in the answer", 120)
    state = {"AVAILABLE": "free", "NOT AVAILABLE": "taken", "NOT ALLOWED": "blocked"}.get(field(text, "status"))
    if not state:
        raise Unsure("no status in the answer", 120)
    return state


def rdap(url):
    req = urllib.request.Request(url, headers={"Accept": "application/rdap+json", "User-Agent": "address-check/1"})
    try:
        with urllib.request.urlopen(req, timeout=WAIT) as r:
            body = json.loads(r.read(500_000))
            if r.status == 200 and body.get("objectClassName") == "domain":
                return 200, str(body.get("ldhName", "")).lower().rstrip(".")
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return 404, ""
        raise Unsure(f"HTTP {e.code}", 300 if e.code in (403, 429) else 0)
    raise Unsure("not an RDAP answer")


proved = {}                                # when a registry last found an address that surely exists


def ask_rdap(base, known):
    def ask(domain):
        code, found = rdap(base + domain)
        if code == 200:
            if found != domain:
                raise Unsure("answer for another name")
            return "taken"
        # A moved or broken service answers 404 to everything. Believe a 404 only
        # if the same service still finds an address that surely exists.
        if time.monotonic() - proved.get(base, -1e9) > 1800:
            if rdap(base + known) != (200, known):
                raise Unsure("the service doesn't find " + known, 300)
            proved[base] = time.monotonic()
        return "free"
    return ask


# .eu and .de: only "taken" can be told, from the DNS. DENIC forbids automated questions,
# and EURid's rules for them could not be confirmed.
REGISTRY = {
    "lu": ask_lu,
    "be": ask_be,
    "com": ask_rdap("https://rdap.verisign.com/com/v1/domain/", "verisign.com"),
    "fr": ask_rdap("https://rdap.nic.fr/domain/", "afnic.fr"),
}
# Questions per minute to each registry, for all visitors together.
PER_MINUTE = {"lu": 12, "be": 30, "com": 30, "fr": 30}


def resolver():
    if os.environ.get("DNS_SERVER"):
        return os.environ["DNS_SERVER"]
    try:
        with open("/etc/resolv.conf") as f:
            return re.search(r"^nameserver\s+(\S+)", f.read(), re.M)[1]
    except (OSError, TypeError):
        return "1.1.1.1"


def skip_name(data, i):
    while data[i]:
        if data[i] >= 192:
            return i + 2
        i += data[i] + 1
    return i + 1


def in_dns(domain):
    """True if the domain has name servers. False proves nothing."""
    number = secrets.token_bytes(2)
    question = b"".join(bytes([len(p)]) + p.encode() for p in domain.split(".")) + b"\0\0\x02\0\x01"
    try:
        server = resolver()
        with socket.socket(socket.AF_INET6 if ":" in server else socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.settimeout(2)
            s.connect((server, 53))
            s.send(number + b"\x01\0\0\x01\0\0\0\0\0\0" + question)
            data = s.recv(4096)
        flags, _, answers = struct.unpack(">HHH", data[2:8])
        if data[:2] != number or flags & 15 or data[12:12 + len(question)].lower() != question:
            return False
        i = 12 + len(question)
        for _ in range(answers):
            i = skip_name(data, i)
            kind, _, _, size = struct.unpack(">HHIH", data[i:i + 10])
            if kind == 2:
                return True
            i += 10 + size
    except (OSError, IndexError, struct.error):
        pass
    return False


class Limit:
    def __init__(self, count, seconds):
        self.count, self.seconds, self.seen, self.lock = count, seconds, {}, threading.Lock()

    def ok(self, key):
        now = time.monotonic()
        with self.lock:
            if len(self.seen) > 5000:
                self.seen = {k: v for k, v in self.seen.items() if v[-1] > now - self.seconds}
            times = [t for t in self.seen.get(key, ()) if t > now - self.seconds]
            allowed = len(times) < self.count
            if allowed:
                times.append(now)
            if times:
                self.seen[key] = times
            return allowed


visitors = Limit(15, 60)
registries = {tld: Limit(n, 60) for tld, n in PER_MINUTE.items()}
paused, cache, lock = {}, {}, threading.Lock()
pool = ThreadPoolExecutor(32)


def look_up(domain):
    tld = domain.rsplit(".", 1)[1]
    if in_dns(domain):
        return "taken"
    if tld not in REGISTRY or paused.get(tld, 0) > time.monotonic() or not registries[tld].ok("all"):
        return "unknown"
    try:
        return REGISTRY[tld](domain)
    except Unsure as e:
        if e.pause:
            paused[tld] = time.monotonic() + e.pause
        print(f".{tld}: {e}", flush=True)      # never the name
    except Exception as e:
        print(f".{tld}: {type(e).__name__}", flush=True)
    return "unknown"


def state(domain):
    now = time.monotonic()
    with lock:
        hit = cache.get(domain)
        if hit and hit[1] > now:
            return hit[0]
    found = look_up(domain)
    with lock:
        if len(cache) > 5000:
            cache.clear()
        cache[domain] = (found, now + KEEP[found])
    return found


def check(name):
    end = time.monotonic() + 9
    jobs = [(f"{name}.{tld}", pool.submit(state, f"{name}.{tld}")) for tld in TLDS]
    out = []
    for domain, job in jobs:
        try:
            found = job.result(max(0, end - time.monotonic()))
        except Late:
            job.cancel()
            found = "unknown"
        out.append({"domain": domain, "state": found})
    return out


class Handler(BaseHTTPRequestHandler):
    timeout = 10
    server_version, sys_version = "seek", ""

    def reply(self, code, body):
        data = json.dumps(body).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        url = urlsplit(self.path)
        if url.path == "/healthz":
            return self.reply(200, {"ok": True})
        if url.path != "/api/address":
            return self.reply(404, {"error": "not found"})
        name = parse_qs(url.query).get("name", [""])[0]
        if not NAME.match(name):
            return self.reply(400, {"error": "name"})
        # Behind Cloudflare the header is the visitor. If someone fakes it, the
        # limits per registry above still hold.
        if not visitors.ok(self.headers.get("CF-Connecting-IP") or self.client_address[0]):
            return self.reply(429, {"error": "busy"})
        self.reply(200, {"name": name, "results": check(name)})

    def log_message(self, *_):
        pass


if __name__ == "__main__":
    ThreadingHTTPServer(("", int(os.environ.get("PORT", "8097"))), Handler).serve_forever()
