package com.aiassistant.backend.chat.service;

import org.springframework.stereotype.Service;

@Service
public class ChatService {

    public String chat(String message) {

        return "You said: " + message;

    }

}