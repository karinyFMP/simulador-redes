import axios from 'axios';

// Vite faz o proxy para o backend em dev
const API_URL = '/api'; 

export const fetchPacketInfo = async () => {
  const response = await axios.get(`${API_URL}/packet-info`);
  return response.data;
};

export const calculateFragmentation = async (packetSize, mtu) => {
  const response = await axios.post(`${API_URL}/fragment`, { packetSize, mtu });
  return response.data;
};

export const generateIPs = async () => {
  const response = await axios.get(`${API_URL}/generate-ips`);
  return response.data;
};
