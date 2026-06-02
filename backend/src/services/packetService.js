/**
 * packetService.js
 * Gera dados simulados de um pacote HTTP real para fins educacionais.
 */

const HTTP_METHODS = ['GET', 'POST', 'PUT', 'DELETE'];
const HTTP_PATHS = ['/api/users', '/api/products', '/home', '/api/orders', '/login'];
const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15',
  'curl/8.4.0',
];

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

const randomIPv4 = () =>
  `${randomInt(1, 223)}.${randomInt(0, 255)}.${randomInt(0, 255)}.${randomInt(1, 254)}`;

/**
 * Gera um pacote HTTP simulado com todas as camadas do modelo TCP/IP.
 * @returns {Object} Objeto com as camadas do pacote
 */
function generatePacket() {
  const srcPort = randomInt(1024, 65535);
  const dstPort = 80;
  const srcIP = randomIPv4();
  const dstIP = randomIPv4();
  const method = randomItem(HTTP_METHODS);
  const path = randomItem(HTTP_PATHS);
  const seqNum = randomInt(100000, 999999999);
  const ackNum = randomInt(100000, 999999999);
  const payloadSize = randomInt(64, 1400);

  return {
    timestamp: new Date().toISOString(),
    totalSize: 14 + 20 + 20 + payloadSize, // Ethernet + IP + TCP + Payload
    layers: {
      application: {
        protocol: 'HTTP/1.1',
        method,
        path,
        host: `${dstIP}`,
        userAgent: randomItem(USER_AGENTS),
        acceptEncoding: 'gzip, deflate, br',
        payloadSize,
        description:
          'A camada de Aplicação é onde os dados do usuário vivem. O protocolo HTTP define como o navegador e o servidor conversam.',
      },
      transport: {
        protocol: 'TCP',
        srcPort,
        dstPort,
        sequenceNumber: seqNum,
        acknowledgmentNumber: ackNum,
        flags: { SYN: false, ACK: true, FIN: false, PSH: true },
        windowSize: 65535,
        checksum: `0x${Math.floor(Math.random() * 65535).toString(16).padStart(4, '0').toUpperCase()}`,
        headerSize: 20,
        description:
          'A camada de Transporte (TCP) garante entrega confiável. O número de sequência rastreia cada byte enviado para reordenação e retransmissão.',
      },
      network: {
        protocol: 'IPv4',
        srcIP,
        dstIP,
        ttl: randomInt(48, 128),
        tos: '0x00',
        identification: `0x${randomInt(0, 65535).toString(16).padStart(4, '0').toUpperCase()}`,
        flags: { DF: true, MF: false },
        fragmentOffset: 0,
        headerSize: 20,
        description:
          'A camada de Rede (IP) define o endereçamento lógico. O TTL evita que pacotes circulem infinitamente na rede.',
      },
      dataLink: {
        protocol: 'Ethernet II',
        srcMAC: Array.from({ length: 6 }, () =>
          randomInt(0, 255).toString(16).padStart(2, '0').toUpperCase()
        ).join(':'),
        dstMAC: Array.from({ length: 6 }, () =>
          randomInt(0, 255).toString(16).padStart(2, '0').toUpperCase()
        ).join(':'),
        etherType: '0x0800 (IPv4)',
        headerSize: 14,
        description:
          'A camada de Enlace usa endereços MAC físicos para comunicação dentro da mesma rede local (LAN).',
      },
    },
  };
}

module.exports = { generatePacket };
