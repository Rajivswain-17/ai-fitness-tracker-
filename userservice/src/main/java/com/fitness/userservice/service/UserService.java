package com.fitness.userservice.service;

import com.fitness.userservice.dto.RegisterRequest;
import com.fitness.userservice.dto.UserResponse;
import com.fitness.userservice.model.User;
import com.fitness.userservice.service.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@Slf4j
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public UserResponse register(RegisterRequest request) {
        log.info("Registering user with email: {}", request.getEmail());

        // DEBUG LOG - ADD THIS
        log.info("🔍 DEBUG - Received RegisterRequest: email={}, keycloakId={}, firstName={}, lastName={}",
                request.getEmail(),
                request.getKeycloakId(),
                request.getFirstName(),
                request.getLastName());

        if (userRepository.existsByEmail(request.getEmail())) {
            log.info("Email already exists: {}, updating keycloakId if needed", request.getEmail());
            User existingUser = userRepository.findByEmail(request.getEmail());

            // UPDATE: Set keycloakId if it's missing or different
            if (existingUser.getKeycloakId() == null || !existingUser.getKeycloakId().equals(request.getKeycloakId())) {
                log.info("Updating keycloakId for user: {}", existingUser.getEmail());
                existingUser.setKeycloakId(request.getKeycloakId());

                // Also update firstName/lastName if they're missing
                if (existingUser.getFirstName() == null && request.getFirstName() != null) {
                    existingUser.setFirstName(request.getFirstName());
                }
                if (existingUser.getLastName() == null && request.getLastName() != null) {
                    existingUser.setLastName(request.getLastName());
                }

                existingUser = userRepository.save(existingUser);
                log.info("Updated user with keycloakId: {}", existingUser.getKeycloakId());
            }

            return mapToResponse(existingUser);
        }

        // New user registration
        User user = new User();
        user.setKeycloakId(request.getKeycloakId());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());  // TODO: Hash password with BCrypt!
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());

        User savedUser = userRepository.save(user);
        log.info("User registered successfully with ID: {} and keycloakId: {}", savedUser.getId(), savedUser.getKeycloakId());

        return mapToResponse(savedUser);
    }

    public UserResponse getUserProfile(String userId) {
        log.info("Fetching user profile for userId: {}", userId);

        User user = userRepository.findById(userId)
                .orElseThrow(() -> {
                    log.error("User not found with ID: {}", userId);
                    return new RuntimeException("User not found with ID: " + userId);
                });

        return mapToResponse(user);
    }

    public Boolean validateUser(String userId) {
        log.info("Validating user with ID: {}", userId);

        boolean exists = userRepository.existsByKeycloakId(userId);
        log.info("User {} validation result: {}", userId, exists);

        return exists;
    }

    private UserResponse mapToResponse(User user) {
        UserResponse response = new UserResponse();
        response.setKeycloakId(user.getKeycloakId());
        response.setId(user.getId());
        response.setEmail(user.getEmail());
        response.setFirstName(user.getFirstName());
        response.setLastName(user.getLastName());
        response.setCreatedAt(user.getCreatedAt());
        response.setUpdatedAt(user.getUpdatedAt());
        return response;
    }
}