import express from 'express';
import axios from 'axios';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(morgan('dev'));

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

app.use(cors());

const API_BASE = 'https://www.thecocktaildb.com/api/json/v1/1';

function extractIngredients(drink) {
  const items = [];
  for (let i = 1; i <= 15; i++) {
    const ing = drink[`strIngredient${i}`];
    const measure = drink[`strMeasure${i}`];
    if (ing && ing.trim() !== '') {
      items.push({ ingredient: ing.trim(), measure: (measure || '').trim() });
    }
  }
  return items;
}

app.get('/', (req, res) => {
  res.render('home');
});

app.get('/random', async (req, res, next) => {
  try {
    const { data } = await axios.get(`${API_BASE}/random.php`);
    const drink = data?.drinks?.[0];
    if (!drink) return res.status(404).render('error', { message: 'No drink found.' });
    const ingredients = extractIngredients(drink);
    res.render('show', { drink, ingredients });
  } catch (err) {
    next(err);
  }
});

app.get('/search', async (req, res, next) => {
  try {
    const q = (req.query.q || '').trim();
    if (!q) return res.render('results', { drinks: [], title: 'Please enter a search term.' });
    const { data } = await axios.get(`${API_BASE}/search.php`, { params: { s: q } });
    const drinks = data?.drinks || [];
    res.render('results', { drinks, title: `Results for “${q}”` });
  } catch (err) {
    next(err);
  }
});

app.get('/ingredient', async (req, res, next) => {
  try {
    const i = (req.query.i || '').trim();
    if (!i) return res.render('results', { drinks: [], title: 'Please enter an ingredient.' });
    const { data } = await axios.get(`${API_BASE}/filter.php`, { params: { i } });
    const drinks = data?.drinks || [];
    res.render('results', { drinks, title: `Drinks with “${i}”` });
  } catch (err) {
    next(err);
  }
});

app.get('/drink/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    const { data } = await axios.get(`${API_BASE}/lookup.php`, { params: { i: id } });
    const drink = data?.drinks?.[0];
    if (!drink) return res.status(404).render('error', { message: 'Drink not found.' });
    const ingredients = extractIngredients(drink);
    res.render('show', { drink, ingredients });
  } catch (err) {
    next(err);
  }
});

app.use((req, res) => {
  res.status(404).render('error', { message: 'Page not found.' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('error', { message: 'Something went wrong. Please try again.' });
});

app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
