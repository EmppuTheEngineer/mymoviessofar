import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

app.get("/api/rated-movies", async (_req, res) => {
  const baseUrl = "https://api.themoviedb.org/3/account/8236834/rated/movies";
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${process.env.TMDB_READ_TOKEN}`,
    },
  };
  try {
    // 1) ensimmäinen sivu
    const firstRes = await fetch(`${baseUrl}?page=1`, options);
    if (!firstRes.ok) {
      const errBody = await firstRes.text();
      return res.status(firstRes.status).json({ error: errBody });
    }
    const firstJson = await firstRes.json();
    const totalPages = firstJson.total_pages ?? 1;
    const allResults = [...(firstJson.results ?? [])];
    // 2) loput sivut
    for (let page = 2; page <= totalPages; page++) {
      const pageRes = await fetch(`${baseUrl}?page=${page}`, options);
      if (!pageRes.ok) continue; // tai throw, jos haluat fail-fast
      const pageJson = await pageRes.json();
      allResults.push(...(pageJson.results ?? []));
    }
    // 3) palauta yhdistetty data
    return res.json({
      ...firstJson,
      page: 1,
      total_pages: totalPages,
      total_results: allResults.length,
      results: allResults,
    });
  } catch (err) {
    return res.status(500).json({ error: "TMDB-kutsu epäonnistui", details: String(err) });
  }
});


app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});