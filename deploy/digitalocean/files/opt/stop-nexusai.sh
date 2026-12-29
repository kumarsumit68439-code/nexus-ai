#!/bin/bash
set -euo pipefail
/opt/nexusai/run.sh stop
echo "NexusAI stopped. Caddy left running (use: systemctl stop caddy)."
