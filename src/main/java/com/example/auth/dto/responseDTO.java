package com.example.auth.dto;

public class responseDTO {
	
private String username;
private String accessToken;
private String refreshToken;
public String getUsername() {
	return username;
}
public String getAccessToken() {
	return accessToken;
}
public void setAccessToken(String accessToken) {
	this.accessToken = accessToken;
}
public String getRefreshToken() {
	return refreshToken;
}
public void setRefreshToken(String refreshToken) {
	this.refreshToken = refreshToken;
}
public void setUsername(String username) {
	this.username = username;
}
}
