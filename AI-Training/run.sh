#!/usr/bin/env bash
#
# Serve the training site on this machine and on the local network.
#
#   ./run.sh              serve on port 8777
#   ./run.sh 9000         serve on port 9000
#   PORT=9000 ./run.sh    same thing
#
# Stop it with Ctrl-C. Nothing is installed and nothing leaves your network.

set -euo pipefail

PORT="${1:-${PORT:-8777}}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if ! [[ "$PORT" =~ ^[0-9]+$ ]] || (( PORT < 1 || PORT > 65535 )); then
  echo "error: '$PORT' is not a valid port" >&2
  exit 1
fi

PY="$(command -v python3 || true)"
if [[ -z "$PY" ]]; then
  echo "error: python3 not found. On macOS: xcode-select --install" >&2
  exit 1
fi

# Fail early with a useful message rather than a traceback from the server.
if "$PY" - "$PORT" <<'EOF'
import socket, sys
s = socket.socket()
s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
try:
    s.bind(("0.0.0.0", int(sys.argv[1])))
except OSError:
    sys.exit(0)      # in use
finally:
    s.close()
sys.exit(1)          # free
EOF
then
  echo "error: port $PORT is already in use. Try:  ./run.sh $((PORT + 1))" >&2
  exit 1
fi

# LAN address. Asking the routing table which interface would reach the
# internet is more reliable than parsing ifconfig — it picks the right one
# when Wi-Fi, Ethernet and VPN interfaces are all up. No packets are sent.
LAN_IP="$("$PY" - <<'EOF'
import socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
try:
    s.connect(("192.0.2.1", 1))     # TEST-NET-1, unroutable by design
    print(s.getsockname()[0])
except OSError:
    print("")
finally:
    s.close()
EOF
)"

bold=""; dim=""; reset=""
if [[ -t 1 ]]; then bold=$'\033[1m'; dim=$'\033[2m'; reset=$'\033[0m'; fi

echo
echo "  ${bold}AI-ready — training site${reset}"
echo "  ${dim}serving $ROOT${reset}"
echo
echo "  on this machine   http://localhost:$PORT"
if [[ -n "$LAN_IP" ]]; then
  echo "  on your network   http://$LAN_IP:$PORT"
  echo "  ${dim}                  phone, tablet or another laptop on the same Wi-Fi${reset}"
else
  echo "  ${dim}on your network   unavailable — no active network interface found${reset}"
fi
echo
echo "  ${dim}Your progress is stored per-browser, so a phone and a laptop keep${reset}"
echo "  ${dim}separate scores. Use Export on the dashboard to move them across.${reset}"
echo "  ${dim}This binds to all interfaces — anyone on your network can reach it.${reset}"
echo
echo "  ${dim}Ctrl-C to stop${reset}"
echo "  ${dim}Run ./verify.py after editing — markup, links, quiz banks and${reset}"
echo "  ${dim}curriculum for the site; prompts, tool schemas, wiring and the${reset}"
echo "  ${dim}offline test suite for the capstone. Non-zero exit on error.${reset}"
echo

# --bind 0.0.0.0 is what makes it reachable from other devices; the default
# would only listen on the loopback interface.
#
# no-store matters: without a Cache-Control header browsers apply heuristic
# caching to .css and .js, so an edit to the stylesheet or a quiz bank appears
# not to have taken effect. That wastes more time than it sounds like it would.
exec "$PY" - "$PORT" "$ROOT" <<'PYSERVER'
import functools, http.server, socketserver, sys

port, root = int(sys.argv[1]), sys.argv[2]


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def log_message(self, fmt, *args):          # one tidy line, no client address
        sys.stderr.write("  %s\n" % (fmt % args))


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


with Server(("0.0.0.0", port), functools.partial(Handler, directory=root)) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n  stopped")
PYSERVER
