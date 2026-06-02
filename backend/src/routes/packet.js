const express = require('express');
const router = express.Router();
const { generatePacket } = require('../services/packetService');

/**
 * GET /api/packet-info
 * Retorna os dados simulados de um pacote.
 */
router.get('/packet-info', (req, res) => {
  try {
    const packet = generatePacket();
    res.json(packet);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao gerar dados do pacote' });
  }
});

module.exports = router;
