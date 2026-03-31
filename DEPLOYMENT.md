# Education Portal Deployment Guide

Bu gollanma `Next.js` taslamasyny `MySQL`, `PM2`, we `Nginx` bilen production ýagdaýda işe goýmak üçin taýýarlanyldy.

## 1. Server talaplary

- Ubuntu 22.04 ýa-da 24.04
- Node.js 20+
- npm
- MySQL Server 8+
- Nginx
- PM2

## 2. Gerekli paketleri guruň

```bash
sudo apt update
sudo apt install -y nginx mysql-server
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

## 3. Proýekti serwere çykaryň

Repo serwere göçüriň ýa-da zip görnüşde ýükläp açyň, soň taslama papkasyna giriň:

```bash
cd /var/www/education-portal
npm install
```

## 4. MySQL bazasyny taýýarlaň

MySQL içine giriň:

```bash
sudo mysql
```

Täze ulanyjy dörediň we ygtyýar beriň:

```sql
CREATE DATABASE education_portal CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'education_user'@'localhost' IDENTIFIED BY 'strong_password_here';
GRANT ALL PRIVILEGES ON education_portal.* TO 'education_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

Soňky ädim hökmünde shemany import ediň:

```bash
mysql -u education_user -p education_portal < database/schema.sql
```

Isleseňiz demo maglumatlary hem ýüklemek bolýar:

```bash
npm run db:seed
```

## 5. Environment variables sazlaň

`.env.example` faýlyndan nusga alyň:

```bash
cp .env.example .env.local
```

`.env.local` üçin production mysaly:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=education_user
DB_PASSWORD=strong_password_here
DB_NAME=education_portal
JWT_SECRET=replace_with_a_long_random_secret
```

`database/schema.sql` faýly `education_portal` bazasyny ulanýar, şonuň üçin `DB_NAME` hem şoňa laýyk bolmaly.

## 6. Production build taýýarlaň

```bash
npm run build
```

Local test üçin:

```bash
npm run start
```

Adatça app `3000` portda işleýär.

## 7. PM2 bilen işe goýuň

Iň ýönekeý usul:

```bash
pm2 start npm --name education-portal -- start -- -p 3000
```

Soňky ýagdaýy görüň:

```bash
pm2 status
pm2 logs education-portal
```

Server restart bolanda awtomatiki açylmagy üçin:

```bash
pm2 startup
pm2 save
```

Alternatiw wariant hökmünde `ecosystem.config.js` ulanyp bilersiňiz:

```js
module.exports = {
  apps: [
    {
      name: 'education-portal',
      script: 'npm',
      args: 'start -- -p 3000',
      cwd: '/var/www/education-portal',
      env: {
        NODE_ENV: 'production',
        PORT: '3000',
      },
    },
  ],
};
```

Soň:

```bash
pm2 start ecosystem.config.js
pm2 save
```

## 8. Nginx reverse proxy sazlaň

Täze konfigurasiýa faýly dörediň:

```bash
sudo nano /etc/nginx/sites-available/education-portal
```

Içine şuny ýazyň:

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Soňra aktivleşdiriň:

```bash
sudo ln -s /etc/nginx/sites-available/education-portal /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

Firewall ulanylýan bolsa:

```bash
sudo ufw allow 'Nginx Full'
```

## 9. SSL sertifikat goşmak

Domain ulanýan bolsaňyz `Let's Encrypt` maslahat berilýär:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

## 10. Täzelenme prosesi

Täze kod çykaranyňyzda şu tertip amatly:

```bash
cd /var/www/education-portal
npm install
npm run build
pm2 restart education-portal
```

## 11. Barlag sanawy

- `npm run build` ýalňyşsyz tamamlandy
- `pm2 status` içinde proses `online`
- `sudo nginx -t` üstünlikli geçdi
- Domain açylýar
- Login we API soraglary işleýär
- MySQL bilen baglanyşyk bar

## 12. Peýdaly komandalar

```bash
pm2 logs education-portal
pm2 restart education-portal
pm2 stop education-portal
pm2 delete education-portal
sudo systemctl status nginx
sudo systemctl status mysql
```
