# Quick Reference Card - filkavp.ru Migration

## Server Access
```bash
# New Server
ssh root@89.169.53.210
Password: 1felIifcVtVq
```

## Quick Commands

### Check Everything is Running
```bash
ssh root@89.169.53.210 /root/verify-setup.sh
```

### Manage Services
```bash
ssh root@89.169.53.210 /root/manage-services.sh status
ssh root@89.169.53.210 /root/manage-services.sh logs
ssh root@89.169.53.210 /root/manage-services.sh restart
```

### Setup SSL (After DNS Propagates)
```bash
ssh root@89.169.53.210 /root/setup-ssl.sh
# OR
ssh root@89.169.53.210 /root/manage-services.sh ssl
```

## Service URLs
- Bot API: http://89.169.53.210:8080
- Cabinet: http://89.169.53.210:8082
- Website (via nginx): http://89.169.53.210

## Important Files
- App Config: `/opt/filka/.env`
- Docker Compose: `/opt/filka/docker-compose.yml`
- Nginx Config: `/etc/nginx/sites-available/filkavp.ru.conf`
- Bot Logs: `docker logs remnawave_bot --tail 100`

## Migration Status
✅ Bot - Running
✅ Database - Restored
✅ Redis - Running
✅ Cabinet - Running
✅ Nginx - Running
⏳ SSL - Waiting for DNS

## Next Action Required
**Wait for DNS propagation, then run:**
```bash
ssh root@89.169.53.210 /root/setup-ssl.sh
```

## DNS Configuration
```
Domain: filkavp.ru
A @ → 89.169.53.210
A www → 89.169.53.210
NS: ns1.reg.ru, ns2.reg.ru
```

---
Migration completed: April 12, 2026
