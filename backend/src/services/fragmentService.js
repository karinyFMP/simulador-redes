/**
 * fragmentService.js
 * Calcula a fragmentação IPv4 de acordo com a RFC 791.
 *
 * Regras:
 *  - Cabeçalho IP = 20 bytes (fixo, não conta no payload fragmentado)
 *  - O campo Fragment Offset é medido em blocos de 8 bytes
 *  - Cada fragmento (exceto o último) deve ter payload múltiplo de 8
 *  - O bit More Fragments (MF) = 1 em todos exceto o último
 */

const IP_HEADER_SIZE = 20;

/**
 * @param {number} packetSize - Tamanho total do pacote original (bytes), incluindo cabeçalho IP
 * @param {number} mtu        - MTU do enlace (bytes)
 * @returns {{ fragments: Array, originalPayload: number, mtu: number, ipHeaderSize: number }}
 */
function calculateFragments(packetSize, mtu) {
  if (packetSize <= 0 || packetSize > 65535) {
    throw new Error('Tamanho do pacote deve estar entre 1 e 65535 bytes.');
  }
  if (mtu < 68) {
    throw new Error('MTU mínimo é 68 bytes (RFC 791).');
  }
  if (mtu > 9000) {
    throw new Error('MTU máximo suportado é 9000 bytes (Jumbo Frames).');
  }

  // Payload original = tamanho total - cabeçalho IP
  const originalPayload = packetSize - IP_HEADER_SIZE;

  // Se o pacote cabe no MTU, não há fragmentação
  if (packetSize <= mtu) {
    return {
      needsFragmentation: false,
      fragments: [
        {
          index: 1,
          totalSize: packetSize,
          payloadSize: originalPayload,
          fragmentOffset: 0,
          offsetBlocks: 0,
          moreFragments: false,
          percentOfOriginal: 100,
        },
      ],
      originalPayload,
      mtu,
      ipHeaderSize: IP_HEADER_SIZE,
    };
  }

  // Tamanho máximo de payload por fragmento (múltiplo de 8)
  const maxPayloadPerFragment = Math.floor((mtu - IP_HEADER_SIZE) / 8) * 8;

  const fragments = [];
  let bytesRemaining = originalPayload;
  let currentOffset = 0; // em bytes
  let index = 1;

  while (bytesRemaining > 0) {
    const payloadSize = Math.min(maxPayloadPerFragment, bytesRemaining);
    const isLast = payloadSize === bytesRemaining;

    fragments.push({
      index,
      totalSize: payloadSize + IP_HEADER_SIZE,
      payloadSize,
      fragmentOffset: currentOffset,           // em bytes (informativo)
      offsetBlocks: currentOffset / 8,          // valor real do campo no cabeçalho IPv4
      moreFragments: !isLast,
      percentOfOriginal: Math.round((payloadSize / originalPayload) * 100),
    });

    currentOffset += payloadSize;
    bytesRemaining -= payloadSize;
    index++;
  }

  return {
    needsFragmentation: true,
    fragments,
    originalPayload,
    totalFragments: fragments.length,
    maxPayloadPerFragment,
    mtu,
    ipHeaderSize: IP_HEADER_SIZE,
  };
}

module.exports = { calculateFragments };
