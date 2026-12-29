#!/bin/bash
set -euo pipefail

# Update NexusAI Docker image.
# Usage:
#   /opt/update-nexusai.sh              # pull latest (or current NEXUSAI_IMAGE tag)
#   /opt/update-nexusai.sh 3.8.50       # pin a SemVer tag
#   /opt/update-nexusai.sh latest       # explicit latest

ENV_FILE=/opt/nexusai/.env
TARGET="${1:-}"

if [ ! -f "$ENV_FILE" ]; then
  echo "Missing ${ENV_FILE}" >&2
  exit 1
fi

if [ -n "$TARGET" ]; then
  NEW_IMAGE="kumarsumit68439-code/nexusai:${TARGET}"
  if grep -q '^NEXUSAI_IMAGE=' "$ENV_FILE"; then
    sed -i "s|^NEXUSAI_IMAGE=.*|NEXUSAI_IMAGE=${NEW_IMAGE}|" "$ENV_FILE"
  else
    echo "NEXUSAI_IMAGE=${NEW_IMAGE}" >> "$ENV_FILE"
  fi
  echo "Set NEXUSAI_IMAGE=${NEW_IMAGE}"
fi

/opt/nexusai/run.sh upgrade
systemctl restart caddy || true
echo "NexusAI update complete."
/opt/status-nexusai.sh
