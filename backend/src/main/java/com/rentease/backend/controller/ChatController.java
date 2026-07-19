package com.rentease.backend.controller;

import com.rentease.backend.model.ChatMessage;
import com.rentease.backend.model.User;
import com.rentease.backend.repository.ChatMessageRepository;
import com.rentease.backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private final ChatMessageRepository chatMessageRepository;
    private final UserRepository userRepository;

    public ChatController(ChatMessageRepository chatMessageRepository, UserRepository userRepository) {
        this.chatMessageRepository = chatMessageRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/history/{otherUserId}")
    public ResponseEntity<?> getChatHistory(@PathVariable Long otherUserId, Principal principal) {
        if (principal == null) return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        User user = userRepository.findByUsername(principal.getName()).orElseThrow();

        List<ChatMessage> history = chatMessageRepository.findChatHistory(user.getId(), otherUserId);
        return ResponseEntity.ok(history);
    }

    @PostMapping("/send")
    public ResponseEntity<?> sendMessage(@RequestBody Map<String, Object> request, Principal principal) {
        if (principal == null) return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        User sender = userRepository.findByUsername(principal.getName()).orElseThrow();

        Long receiverId = Long.valueOf(request.get("receiverId").toString());
        String content = request.get("content").toString();

        User receiver = userRepository.findById(receiverId)
                .orElseThrow(() -> new RuntimeException("Receiver not found"));

        ChatMessage message = new ChatMessage();
        message.setSender(sender);
        message.setReceiver(receiver);
        message.setContent(content);
        message.setTimestamp(LocalDateTime.now());
        message.setRead(false);

        ChatMessage saved = chatMessageRepository.save(message);
        return ResponseEntity.ok(saved);
    }
}
