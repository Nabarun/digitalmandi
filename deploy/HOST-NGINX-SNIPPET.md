# Host nginx snippet for DigitalMandi

Add this inside the active `server {}` block on the VPS host nginx config:

```nginx
location /digitalmandi/ {
    proxy_pass http://127.0.0.1:4321/;
    proxy_http_version 1.1;

    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

Then run:

```bash
sudo nginx -t
sudo systemctl reload nginx
```
