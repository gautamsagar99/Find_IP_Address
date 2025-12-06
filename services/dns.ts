import { DnsResponse } from '../types';

/**
 * Resolves a domain name to IPv4 and IPv6 addresses using Google's DNS-over-HTTPS API.
 */
export const resolveDomain = async (domain: string): Promise<{ ipv4: string | null, ipv6: string | null }> => {
  try {
    const cleanDomain = domain.replace(/^(https?:\/\/)/, '').split('/')[0];
    
    // Fetch IPv4 (Type A) and IPv6 (Type AAAA) in parallel
    const [ipv4Res, ipv6Res] = await Promise.all([
      fetch(`https://dns.google/resolve?name=${cleanDomain}&type=A`),
      fetch(`https://dns.google/resolve?name=${cleanDomain}&type=AAAA`)
    ]);
    
    let ipv4 = null;
    let ipv6 = null;

    if (ipv4Res.ok) {
      const data: DnsResponse = await ipv4Res.json();
      if (data.Status === 0 && data.Answer) {
        const record = data.Answer.find((r) => r.type === 1);
        if (record) ipv4 = record.data;
      }
    }

    if (ipv6Res.ok) {
      const data: DnsResponse = await ipv6Res.json();
      if (data.Status === 0 && data.Answer) {
        const record = data.Answer.find((r) => r.type === 28); // Type 28 is AAAA
        if (record) ipv6 = record.data;
      }
    }
    
    return { ipv4, ipv6 };
  } catch (error) {
    console.error("DNS Lookup Error:", error);
    throw error;
  }
};

/**
 * Converts a standard IPv4 string (x.x.x.x) to its continuous Binary representation (32 bits).
 * Example: 192.168.1.1 -> 11000000101010000000000100000001
 */
export const ipToBinary = (ip: string): string => {
  return ip
    .split('.')
    .map((part) => {
      const num = parseInt(part, 10);
      // Convert to binary string and pad with leading zeros to ensure 8 bits
      return num.toString(2).padStart(8, '0');
    })
    .join(''); // No dots, continuous string
};

/**
 * Converts a standard IPv4 string (x.x.x.x) to its 32-bit Decimal Integer representation.
 * This is the "complete number" that systems can use directly.
 * Example: 192.168.1.1 -> 3232235777
 */
export const ipToInteger = (ip: string): number => {
  return ip
    .split('.')
    .reduce((acc, part) => {
      return (acc * 256) + parseInt(part, 10);
    }, 0);
};