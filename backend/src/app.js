require('dotenv').config();
const express = require('express');
const cors = require('cors');

const packetRoutes = require('./routes/packet');
const fragmentRoutes = require('./routes/fragment');
const ipsRoutes = require('./routes/ips');

const app = express();
const PORT = process.env.PORT || 3001;

// ─── Middlewares ────────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}));

app.use(express.json());

// ─── Routes ─────────────────────────────────────────────────────────────────
app.use('/api', packetRoutes);
app.use('/api', fragmentRoutes);
app.use('/api', ipsRoutes);

// ─── Health check ───────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ─── Global error handler ───────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('[ERROR]', err.message);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Simulador de Redes API rodando em http://localhost:${PORT}`);
  console.log(`   GET  /api/packet-info`);
  console.log(`   POST /api/fragment`);
  console.log(`   GET  /api/generate-ips\n`);
});
