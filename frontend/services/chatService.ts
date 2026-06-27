import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

export async function sendMessage(message: string) {
  const response = await api.post("/chat", {
    message,
  });

  return response.data;
}
type Message = {
    id: string;
    role: "user" | "assistant";

    content: string;

    image?: string;

    isLoading?: boolean;

    isStreaming?: boolean;
}