package com.fitness.gateway;

import com.fitness.gateway.user.RegisterRequest;
import com.fitness.gateway.user.UserService;
import com.nimbusds.jwt.JWTClaimsSet;
import com.nimbusds.jwt.SignedJWT;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import org.springframework.web.server.WebFilter;
import org.springframework.web.server.WebFilterChain;
import reactor.core.publisher.Mono;

@Component
public class KeycloakUserSyncFilter implements WebFilter {
    private static final Logger log = LoggerFactory.getLogger(KeycloakUserSyncFilter.class);
    private final UserService userService;

    public KeycloakUserSyncFilter(UserService userService) {
        this.userService = userService;
    }

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, WebFilterChain chain) {
        String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
        String token = exchange.getRequest().getHeaders().getFirst("Authorization");
        RegisterRequest registerRequest = getUserDetails(token);

        if (userId == null){
            userId = registerRequest.getKeycloakId();
        }


        if (userId != null && token != null) {
            String finalUserId = userId;
            String finalUserId1 = userId;
            return userService.validateUser(registerRequest.getKeycloakId())
                    .flatMap(exist -> {
                        if (!exist) {
                            log.info("User {} does not exist, syncing from Keycloak...", finalUserId1);

                            if (registerRequest != null) {
                                return userService.registerUser(registerRequest)
                                        .doOnSuccess(user -> log.info("User registered successfully: {}", user.getId()))
                                        .then();
                            } else {
                                log.error("Failed to extract user details from token");
                                return Mono.empty();
                            }
                        } else {
                            log.info("User {} already exists, skipping sync.", finalUserId1);
                            return Mono.empty();
                        }
                    })
                    .then(Mono.defer(() -> {
                        ServerHttpRequest mutatedRequest = exchange.getRequest().mutate()
                                .header("X-User-Id", finalUserId)
                                .header("Authorization", token)
                                .build();
                        return chain.filter(exchange.mutate().request(mutatedRequest).build());
                    }))
                    .onErrorResume(error -> {
                        log.error("Error in KeycloakUserSyncFilter: {}", error.getMessage(), error);
                        return chain.filter(exchange);
                    });
        }

        return chain.filter(exchange);
    }

    private RegisterRequest getUserDetails(String token) {
        try {
            String tokenWithoutBearer = token.replace("Bearer ", "").trim();
            SignedJWT signedJWT = SignedJWT.parse(tokenWithoutBearer);
            JWTClaimsSet claims = signedJWT.getJWTClaimsSet();

            RegisterRequest registerRequest = new RegisterRequest();
            registerRequest.setEmail(claims.getStringClaim("email"));
            registerRequest.setKeycloakId(claims.getStringClaim("sub"));
            registerRequest.setPassword("dummy@123123");
            registerRequest.setFirstName(claims.getStringClaim("given_name"));
            registerRequest.setLastName(claims.getStringClaim("family_name"));

            // DEBUG LOG
            log.info("🔍 DEBUG - Created RegisterRequest: email={}, keycloakId={}, firstName={}, lastName={}",
                    registerRequest.getEmail(),
                    registerRequest.getKeycloakId(),
                    registerRequest.getFirstName(),
                    registerRequest.getLastName());

            log.debug("Extracted user details from token - Email: {}, KeycloakId: {}",
                    registerRequest.getEmail(), registerRequest.getKeycloakId());

            return registerRequest;
        } catch (Exception e) {
            log.error("Error parsing JWT token: {}", e.getMessage(), e);
            return null;
        }
    }
}