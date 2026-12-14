const express = require('express');
const mongoose = require('mongoose');

const app = express();
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/appdb';
const Visit = mongoose.model('Visit', new mongoose.Schema({ count: Number }));

app.get('/', (req, res) => res.send('Hello from Node.js + MongoDB!'));

app.get('/visit', async (req, res) => {
  try {
    const doc = await Visit.findOneAndUpdate({}, { $inc: { count: 1 } }, { upsert: true, new: true });
    res.json({ visits: doc.count });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/health', (req, res) =>
  res.json({ status: 'ok', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));

async function connect() {
  try { await mongoose.connect(MONGO_URL); console.log('MongoDB connected'); }
  catch (e) { console.log('Mongo not ready, retrying...'); setTimeout(connect, 3000); }
}
connect();

app.listen(3000, () => console.log('Server running on port 3000'));

app.get('/about', (req, res) => res.send('About page: DevOps lab app v1'));
