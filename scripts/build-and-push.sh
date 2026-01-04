#!/bin/bash
# =============================================================================
# STC Operations Hub - Build and Push Docker Images
# =============================================================================
# Usage: ./scripts/build-and-push.sh [tag]
# Example: ./scripts/build-and-push.sh v1.0.0
# =============================================================================

set -e

# Configuration
REGISTRY="10.24.204.100:7443"
NAMESPACE="nebula-codes"
TAG="${1:-latest}"

BACKEND_IMAGE="${REGISTRY}/${NAMESPACE}/stc-hub-backend:${TAG}"
FRONTEND_IMAGE="${REGISTRY}/${NAMESPACE}/stc-hub-frontend:${TAG}"

echo "=============================================="
echo "Building STC Operations Hub Docker Images"
echo "=============================================="
echo "Registry: ${REGISTRY}"
echo "Tag: ${TAG}"
echo "Backend Image: ${BACKEND_IMAGE}"
echo "Frontend Image: ${FRONTEND_IMAGE}"
echo "=============================================="

# Build backend
echo ""
echo "[1/4] Building backend image..."
docker build -t "${BACKEND_IMAGE}" ./backend

# Build frontend
echo ""
echo "[2/4] Building frontend image..."
docker build -t "${FRONTEND_IMAGE}" ./frontend

# Push backend
echo ""
echo "[3/4] Pushing backend image..."
docker push "${BACKEND_IMAGE}"

# Push frontend
echo ""
echo "[4/4] Pushing frontend image..."
docker push "${FRONTEND_IMAGE}"

echo ""
echo "=============================================="
echo "Build and push completed successfully!"
echo "=============================================="
echo ""
echo "To deploy to Docker Swarm, run:"
echo "  docker stack deploy -c docker-compose.yml stc-hub"
echo ""
echo "Or deploy via Portainer Stacks UI"
echo "=============================================="
