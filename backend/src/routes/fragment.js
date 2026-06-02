const express = require('express');
const router = express.Router();
const { calculateFragments } = require('../services/fragmentService');

/**
 * POST /api/fragment
 * Calcula a fragmentação de um pacote baseado no MTU.
 * Corpo esperado: { packetSize: number, mtu: number }
 */
router.post('/fragment', (req, res) => {
  try {
    const { packetSize, mtu } = req.body;

    if (!packetSize || !mtu) {
      return res.status(400).json({ error: 'packetSize e mtu são obrigatórios' });
    }

    const result = calculateFragments(Number(packetSize), Number(mtu));
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
