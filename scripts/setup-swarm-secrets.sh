#!/bin/bash
# =============================================================================
# STC Operations Hub - Setup Docker Swarm Secrets and Configs
# =============================================================================
# Run this script on a Swarm manager node before deploying the stack
# Usage: ./scripts/setup-swarm-secrets.sh
# =============================================================================

set -e

echo "=============================================="
echo "Setting up Docker Swarm Secrets and Configs"
echo "=============================================="

# Check if running on a swarm manager
if ! docker info 2>/dev/null | grep -q "Swarm: active"; then
    echo "ERROR: Docker Swarm is not active. Initialize swarm first with:"
    echo "  docker swarm init"
    exit 1
fi

# Create secrets
echo ""
echo "Creating Docker secrets..."
echo ""

# UEX Bearer Token
if docker secret ls | grep -q "uex_bearer_token"; then
    echo "Secret 'uex_bearer_token' already exists. Skipping..."
else
    read -sp "Enter UEX Bearer Token: " UEX_BEARER_TOKEN
    echo ""
    echo "$UEX_BEARER_TOKEN" | docker secret create uex_bearer_token -
    echo "Created secret: uex_bearer_token"
fi

# UEX Secret Key
if docker secret ls | grep -q "uex_secret_key"; then
    echo "Secret 'uex_secret_key' already exists. Skipping..."
else
    read -sp "Enter UEX Secret Key: " UEX_SECRET_KEY
    echo ""
    echo "$UEX_SECRET_KEY" | docker secret create uex_secret_key -
    echo "Created secret: uex_secret_key"
fi

# Create config
echo ""
echo "Creating Docker configs..."
echo ""

if docker config ls | grep -q "backend-env"; then
    echo "Config 'backend-env' already exists. Skipping..."
else
    # Create a temporary env file
    cat > /tmp/backend-env.tmp << 'EOF'
NODE_ENV=production
PORT=3001
DATABASE_URL=file:/app/data/stc-hub.db
UEX_API_BASE_URL=https://api.uexcorp.uk/2.0/
CORS_ORIGIN=*
LOG_LEVEL=info
EOF
    docker config create backend-env /tmp/backend-env.tmp
    rm /tmp/backend-env.tmp
    echo "Created config: backend-env"
fi

echo ""
echo "=============================================="
echo "Setup completed!"
echo "=============================================="
echo ""
echo "Secrets created:"
docker secret ls
echo ""
echo "Configs created:"
docker config ls
echo ""
echo "You can now deploy the stack with:"
echo "  docker stack deploy -c docker-compose.yml stc-hub"
echo "=============================================="
