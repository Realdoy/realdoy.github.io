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

Not online yet. It needs a container beside `seek-web` in `~/seek/compose.yaml`:

```yaml
  seek-address:
    image: python:3.13-alpine
    command: python /app/server.py
    volumes: ["./website/tools/address-check:/app:ro"]
    environment: { PYTHONDONTWRITEBYTECODE: "1" }
    user: "65534"
    read_only: true
    cap_drop: [ALL]
    restart: unless-stopped
```

and in the nginx server block of `seek-web` (no access log, because the address holds the name a visitor typed):

```nginx
location = /api/address { access_log off; proxy_pass http://seek-address:8097; }
```
