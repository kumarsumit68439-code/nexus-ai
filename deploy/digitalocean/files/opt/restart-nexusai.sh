#!/bin/bash
set -euo pipefail
/opt/nexusai/run.sh restart
systemctl restart caddy || true
