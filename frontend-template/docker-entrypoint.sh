#!/usr/bin/env bash
set -e
: "${GRAPHQL_URL:=http://localhost:8000/graphql}"
if [ -f /usr/share/nginx/html/env.js ]; then
  envsubst < /usr/share/nginx/html/env.js > /usr/share/nginx/html/env.js.tmp
  mv /usr/share/nginx/html/env.js.tmp /usr/share/nginx/html/env.js
else
  cat <<'EOF' >/usr/share/nginx/html/env.js
window.__APP_ENV__ = { GRAPHQL_URL: "${GRAPHQL_URL}" };
EOF
  envsubst < /usr/share/nginx/html/env.js > /usr/share/nginx/html/env.js.tmp
  mv /usr/share/nginx/html/env.js.tmp /usr/share/nginx/html/env.js
fi
exec "$@"
