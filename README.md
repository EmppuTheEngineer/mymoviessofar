# My Movies So Far

Yksinkertainen projekti, joka hakee TMDB:stä tähän mennessä arvostelut (näkemäni) elokuvat vuodelta 2026 alkaen

Projektissa on kaksi osaa:
- `backend`: Express + TypeScript -palvelin, joka hakee datan TMDB API:sta (hyvin, HYVIN yksinkertainen)
- `frontend`: React + TypeScript + Vite -sovellus, joka näyttää listan ja yksittäisen elokuvan näkymän

## Ominaisuudet

- Hakee kaikki arvostellut elokuvat TMDB-tililtä
- Näyttää elokuvakortit ja yksittäisen elokuvan sivun
- Suodatus genren mukaan
- Haku elokuvan nimellä
- Lajittelu julkaisupäivän mukaan (uusin/vanhin)

## Vaatimukset

- Node.js 18+ (suositus: uusin LTS)
- npm
- TMDB Read Access Token


## Asennus

Asenna riippuvuudet molempiin kansioihin:

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Ympäristömuuttujat

Luo backendiin oma `.env`-tiedosto (.env-example):

```bash
cd backend
cp .env-example .env
```

Aseta `backend/.env`-tiedostoon:

```env
TMDB_READ_TOKEN=YOUR_TOKEN_HERE
```

## Sovelluksen käynnistys (kehitys)

Käynnistä backend:

```bash
cd backend
npx tsx index.ts
```

Backend käynnistyy osoitteeseen `http://localhost:3000`.

Käynnistä frontend toisessa terminaalissa:

```bash
cd frontend
npm run dev
```

Frontend käynnistyy Viten oletusosoitteeseen (yleensä `http://localhost:5173`)
