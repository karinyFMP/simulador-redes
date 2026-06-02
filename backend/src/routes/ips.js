const express = require('express');
const router = express.Router();
const { getIPData } = require('../services/ipService');

/**
 * GET /api/generate-ips
 * Retorna dados comparativos e IPs gerados aleatoriamente (IPv4 vs IPv6).
 */
router.get('/generate-ips', (req, res) => {
  try {
    const ipData = getIPData();
    res.json(ipData);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao gerar IPs' });
  }
});

module.exports = router;
