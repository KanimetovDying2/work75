export interface CipherRequest {
  password: string;
  message: string;
}

export interface CipherResponse {
  encoded?: string; 
  decoded?: string; 
  error?: string;
}
