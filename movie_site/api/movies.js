
export default async function handler(req, res) {
  const API_KEY = process.env.TMDB_API_TOKEN;
  const BASE_URL = 'https://api.themoviedb.org/3';

  if (!API_KEY) {
    return res.status(500).json({
      error: 'TMDB API token is missing',
    });
  }

  const query = req.query.query || '';

  const endpoint = query
    ? `/search/movie?query=${encodeURIComponent(query)}`
    : '/movie/popular';

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
    });

    const data = await response.json();

    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({
      error: 'Failed to fetch movies',
    });
  }
}

