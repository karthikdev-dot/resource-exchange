package com.example.service;





import java.util.Map;

import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class UserServiceClient {


private final RestClient restClient;

public UserServiceClient(RestClient restClient) {
    this.restClient = restClient;
}

public Map<?, ?> getUserById(Long userId) {
    return restClient.get()
            .uri("/api/users/{id}", userId)
            .retrieve()
            .body(Map.class);
}

public String getUsername(Long userId) {
    Map<?, ?> user = getUserById(userId);

    Object username = user.get("username");

    return username != null ? username.toString() : "Unknown";
}


}
