// Minimal JokeAPI example (no EJS): returns a joke from JokeAPI
import express from 'express';
import axios from 'axios';
const app = express();
const PORT = process.env.PORT || 4000;
app.get('/joke', async (req, res) => {
  try {
    const { data } = await axios.get('https://v2.jokeapi.dev/joke/Any?type=single');
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch joke' });
  }
});
app.listen(PORT, () => console.log(`JokeAPI app on port ${PORT}`));
