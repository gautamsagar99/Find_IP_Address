export interface IPResult {
  domain: string;
  ipv4: string | null;
  ipv6: string | null;
  binary: string | null; // e.g., 10001110111110100111000110010011 (continuous 32-bit)
  integer: number | null; // e.g., 2398712211
  timestamp: number;
}

export interface DnsResponse {
  Status: number;
  Answer?: {
    name: string;
    type: number;
    data: string;
  }[];
}

export interface GeminiExplanationState {
  loading: boolean;
  text: string | null;
  error: string | null;
}