# Portainer / Docker Manager notes

Use `docker-compose.yml` in this repo.

Service name:
- `digitalmandi`

Published port:
- host `4321` -> container `80`

After the stack is up, the direct test URL should be:
- `http://YOUR_VPS_IP:4321`

Recommended final setup:
- keep published port for testing
- route `/digitalmandi/` from host nginx to `http://127.0.0.1:4321/`
