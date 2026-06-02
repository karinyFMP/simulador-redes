/**
 * ipService.js
 * Gera IPs aleatórios (IPv4 e IPv6) para demonstração educacional.
 */

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

/**
 * Gera um endereço IPv4 aleatório (X.X.X.X)
 * Evitando blocos reservados comuns (0, 10, 127, 172.16-31, 192.168, 224-255)
 */
function generateRandomIPv4() {
  let firstOctet = randomInt(1, 223);
  
  // Evitar localhost e blocos privados
  while ([10, 127].includes(firstOctet)) {
    firstOctet = randomInt(1, 223);
  }

  let secondOctet = randomInt(0, 255);
  if (firstOctet === 172 && secondOctet >= 16 && secondOctet <= 31) {
      secondOctet = 32; // Simples ajuste para fora do range privado
  }
  if (firstOctet === 192 && secondOctet === 168) {
      secondOctet = 169; // Simples ajuste
  }

  const thirdOctet = randomInt(0, 255);
  const fourthOctet = randomInt(1, 254);

  return `${firstOctet}.${secondOctet}.${thirdOctet}.${fourthOctet}`;
}

/**
 * Gera um endereço IPv6 completo (8 blocos hexadecimais)
 * Formato padrão, sem abreviações com :: (para ser mais didático e visual)
 */
function generateRandomIPv6() {
  const blocks = [];
  // Usa o prefixo 2001: (Global Unicast típico de documentação/exemplos)
  blocks.push('2001');
  blocks.push(randomInt(0, 65535).toString(16).padStart(4, '0'));
  
  for (let i = 0; i < 6; i++) {
    blocks.push(randomInt(0, 65535).toString(16).padStart(4, '0'));
  }

  return blocks.join(':');
}

/**
 * Retorna os IPs e metadados sobre o espaço de endereçamento
 */
function getIPData() {
    return {
        ipv4: {
            address: generateRandomIPv4(),
            version: 4,
            bits: 32,
            totalAddresses: "4.3 Bilhões",
            math: "2^32",
            format: "Decimal Pontuado (4 octetos)",
            headerSize: "20 bytes (variável)",
            shortcomings: "Esgotamento de endereços, necessidade de NAT."
        },
        ipv6: {
            address: generateRandomIPv6(),
            version: 6,
            bits: 128,
            totalAddresses: "340 Undecilhões",
            math: "2^128",
            format: "Hexadecimal (8 blocos de 16 bits)",
            headerSize: "40 bytes (fixo)",
            improvements: "Espaço infinito na prática, autoconfiguração (SLAAC), sem necessidade de NAT, IPsec nativo."
        }
    }
}

module.exports = { getIPData };
