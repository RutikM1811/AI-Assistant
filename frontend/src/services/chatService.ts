import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

export interface ChatResponse {
  reply: string;
}

export async function sendMessage(message: string): Promise<ChatResponse> {
  const response = await api.post<ChatResponse>("/chat", {
    message,
  });

  return response.data;
}