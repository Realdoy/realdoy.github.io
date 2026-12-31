#!/bin/sh
# Adds the web address lookup beside the nginx of seek.lu, at /api/address.
# compose.yaml stays as it is; undo with: sh install.sh remove
# Goes back by itself if the check afterwards fails. Lives in ~/seek/address-check with server.py.
set -eu
cd "$HOME/seek"
new=address-check
[ -f compose.yaml ] && [ -f $new/server.py ] || { echo "STOPPED: a file is missing. Nothing was changed."; exit 1; }
if [ "$(id -u)" = 0 ]; then docker() { command docker "$@"; }
else echo "Type your server password (you won't see it while typing):"; sudo -v; docker() { sudo docker "$@"; }; fi
site=http://127.0.0.1:8080
# True if nginx serves the homepage that is on the disk right now (it may be updated meanwhile).
page() { curl -fsS --max-time 10 -o $new/home.tmp "$site/" && cmp -s $new/home.tmp website/index.html; }
page_soon() { for i in 1 2 3 4 5; do if page 2>/dev/null; then return 0; fi; sleep 2; done; return 1; }

undo() {
  rm -f compose.override.yaml
  if [ -f $new/override.before ]; then mv $new/override.before compose.override.yaml; cat $new/server.last.py > $new/server.py; fi
  docker compose up -d --remove-orphans --wait --wait-timeout 90 || true
  if [ -f compose.override.yaml ]; then docker compose restart seek-address || true; fi
  page_soon
}
if [ "${1:-}" = remove ]; then
  if undo; then echo "DONE: the address check is gone, seek.lu runs as before."; exit 0; fi
  echo "PROBLEM: seek.lu doesn't answer. Tell Claude right away."; exit 1
fi

if [ -f compose.override.yaml ] && ! grep -q '^# seek address check' compose.override.yaml; then
  echo "STOPPED: there is already another compose.override.yaml. Nothing was changed."; exit 1
fi
page_soon || { echo "STOPPED: seek.lu doesn't answer right now. Nothing was changed."; exit 1; }

# nginx keeps its own settings plus one address, without logs because it holds the
# name that a visitor typed. The resolver line lets nginx
# start even when the lookup is down, so the website never depends on it.
docker exec seek-web cat /etc/nginx/conf.d/default.conf > $new/running.conf
if grep -q '/api/address' $new/running.conf; then mv $new/running.conf $new/default.conf.new
else
  awk '{ print } /^[ \t]*server[ \t]*\{/ && !n++ {
    print "    location = /api/address {"
    print "        access_log off;"
    print "        error_log /dev/null;"
    print "        resolver 127.0.0.11 valid=30s;"
    print "        set $lookup http://seek-address:8097;"
    print "        proxy_pass $lookup;"
    print "        proxy_read_timeout 12s;"
    print "    }" }' $new/running.conf > $new/default.conf.new
  rm $new/running.conf
fi
grep -q '/api/address' $new/default.conf.new || { echo "STOPPED: the web server's settings look different than expected. Nothing was changed."; exit 1; }
chmod 755 $new; chmod 644 $new/server.py $new/default.conf.new
image=$(docker inspect -f '{{.Config.Image}}' seek-web)
docker run --rm --entrypoint nginx -v "$PWD/$new/default.conf.new:/etc/nginx/conf.d/default.conf:ro" "$image" -t -q ||
  { echo "STOPPED: the web server doesn't accept the new settings. Nothing was changed."; exit 1; }
docker pull -q python:3.13-alpine >/dev/null || { echo "STOPPED: a download failed. Nothing was changed."; exit 1; }

if [ -f compose.override.yaml ] && [ -f $new/server.last.py ]; then cp compose.override.yaml $new/override.before; else rm -f $new/override.before; fi
cat $new/default.conf.new > $new/default.conf; rm $new/default.conf.new; chmod 644 $new/default.conf
cat > compose.override.yaml <<'Y'
# seek address check: read together with compose.yaml. Remove: sh ~/seek/address-check/install.sh remove
services:
  nginx:
    volumes:
      - ./address-check/default.conf:/etc/nginx/conf.d/default.conf:ro
  seek-address:
    image: python:3.13-alpine
    container_name: seek-address
    command: python /app/server.py
    volumes:
      - ./address-check/server.py:/app/server.py:ro
    user: "65534"
    read_only: true
    cap_drop: [ALL]
    security_opt: ["no-new-privileges:true"]
    mem_limit: 128m
    pids_limit: 200
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "python", "-c", "import urllib.request as u; u.urlopen('http://127.0.0.1:8097/healthz', timeout=3)"]
      interval: 60s
      timeout: 5s
      start_period: 20s
      start_interval: 1s
    logging:
      driver: json-file
      options: { max-size: "1m", max-file: "2" }
Y

works() {
  n=0
  while [ $n -lt 15 ]; do
    if page 2>/dev/null &&
       [ "$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "$site/api/address?name=ab")" = 400 ] &&
       curl -fsS --max-time 14 "$site/api/address?name=restena" 2>/dev/null | grep -q '"restena.lu", "state": "taken"'; then return 0; fi
    n=$((n + 1)); sleep 2
  done
  return 1
}
echo "Adding the address check..."
if docker compose up -d --wait --wait-timeout 90 && docker compose restart seek-address >/dev/null && works; then
  rm -f $new/override.before; cp $new/server.py $new/server.last.py
  echo; echo "DONE: the address check runs. seek.lu works as before."; exit 0
fi
echo "The check failed. Going back to how it was..."
if undo; then echo "STOPPED: seek.lu runs as it did before this update."
else echo "PROBLEM: seek.lu doesn't answer. Tell Claude right away."; fi
exit 1
