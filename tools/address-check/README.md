# Is my web address still free?

The box: `/wish-address.js` and `/wish-address.css`, used as `<wish-address></wish-address>`. Colours are the `--wish-*` values at the top of the CSS.
The lookup: `server.py` (Python, no packages). Tests: `python3 -m unittest` in this folder.

## Who is asked

| Ending | Asked | Rules |
|---|---|---|
| .lu | WHOIS, whois.dns.lu:43 | Checking a name's status is allowed, high-volume automated questions aren't. So: only when a visitor asks, 12 a minute at most, with short memory. Too many questions double the waiting time. [Protocols](https://dns.lu/en/domains/apiprotocols), [policy](https://dns.lu/files/documents/2025-05/RegistreLu_en_WhoisPolicy.pdf) |
| .be | DAS, das.dns.be:4343 | Made for websites, 50 questions a minute. [Docs](https://docs.dnsbelgium.be/be/general/whoisanddas.html) |
| .com | RDAP, rdap.verisign.com | [Help](https://www.verisign.com/news-insights/registration-data-access-protocol/help/) |
| .fr | RDAP, rdap.nic.fr | "Behave reasonably", stop on HTTP 429. [Afnic](https://www.afnic.fr/en/observatory-and-resources/expert-papers/rdap-obtaining-information-on-a-domain-name/) |
| .de, .eu | Only the DNS, which can prove "taken" but never "free" | [DENIC](https://www.denic.de/en/legal-notice-and-terms-of-use/) forbids automated questions. EURid's rules couldn't be confirmed. The box links to the registry |

Every ending is looked up in the DNS first. Only a clear answer from a registry becomes "free"; errors, limits and odd answers become "not sure".

## Putting it online

Not online yet. `server.py` and `install.sh` go to `~/seek/address-check/` on the server, then `sh ~/seek/address-check/install.sh` (asks for the sudo password). `Put address check live.bat` in the project files (address-check/live) does both from the owner's PC.

- It adds `compose.override.yaml` beside `compose.yaml`: a small container `seek-address` and the route `/api/address` in `seek-web`. Plain `docker compose` commands in `~/seek` read both files; with `-f compose.yaml` the check would drop out.
- It checks that the homepage is still served, asks for restena.lu as a real test, and goes back by itself if anything fails.
- Undo: `sh ~/seek/address-check/install.sh remove`
- The website never depends on it: if the lookup is down, only the box says it isn't working.
- `update.sh` doesn't touch that folder. After changing `server.py`, run the installer again.

## Using the box in a page

```html
<link rel="stylesheet" href="/wish-address.css?v=1">
<script defer src="/wish-address.js?v=1"></script>
<wish-address></wish-address>
```
