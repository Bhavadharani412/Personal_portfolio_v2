export interface Env {
  GROQ_API_KEY?: string;
  GROQ_MODEL?: string;
  ALLOWED_ORIGINS?: string;
  RATE_LIMIT_PER_MINUTE?: string;
  CHAT_ENABLED?: string;
  BUILD_SHA?: string;
}

export interface ChatRequest {
  message: string;
  chat_session_id?: string;
}

export interface ChatResponse {
  reply: string;
  chat_session_id?: string;
  request_id?: string;
  error?: string;
}

export interface OperationalLog {
  request_id: string;
  route: string;
  status: number;
  duration_ms: number;
  error_type?: string;
}
