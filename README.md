# Education Portal

Bu taslama `Next.js` frontend/backend we `MySQL` maglumat bazasy bilen ýazylan bilim portalydyr.

## Funksiýalar

- Ulanyjy hasaba durmak we giriş etmek
- Kurs katalogy, gözleg we dereje boýunça süzgüç
- Kurs sahypasy we sapak sanawy
- Text, video ýa-da file görnüşli material sahypasy
- Profil sahypasy we ýazylan kurslar
- Admin panel arkaly kurs/sapak CRUD
- Route Handlers arkaly REST API

## Gurnama

1. `.env.example` faýlyny `.env.local` diýip göçüriň.
2. `database/schema.sql` faýlyny MySQL içine import ediň.
3. Isleseňiz demo maglumat üçin `npm run db:seed` işlediň.
4. Soňra development server işlediň:

```bash
npm run dev
```

## Demo admin

`npm run db:seed` ýerine ýetirilenden soň:

- Email: `admin@portal.local`
- Parol: `Admin1234`

## Environment variables

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=education_portal
JWT_SECRET=change_this_to_a_long_random_secret
```

## Deployment

Doly deployment gollanmasy üçin şu faýla serediň:

- [`DEPLOYMENT.md`](./DEPLOYMENT.md)
