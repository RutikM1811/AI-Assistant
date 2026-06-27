package com.aiassistant.backend.chat.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.*;

import com.aiassistant.backend.chat.dto.ChatRequest;
import com.aiassistant.backend.chat.dto.ChatResponse;
import com.aiassistant.backend.chat.service.ChatService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of(
                "status", "UP",
                "service", "AI Assistant API"
        );
    }

    @PostMapping("/chat")
    public ChatResponse chat(@Valid @RequestBody ChatRequest request) {

        String reply = chatService.chat(request.getMessage());

        return new ChatResponse(reply);
    }
}