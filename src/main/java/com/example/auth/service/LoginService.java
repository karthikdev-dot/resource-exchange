package com.example.auth.service;

import java.util.Optional;




import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import org.springframework.stereotype.Service;

import com.example.auth.dto.loginRequestDTO;
import com.example.auth.dto.responseDTO;
import com.example.auth.entity.Registerentity;
import com.example.auth.security.JWTgenerator;
import com.example.auth.repository.RegisterRepo;


@Service
public class LoginService {

	@Autowired
	RegisterRepo registerRepo;
	@Autowired
	JWTgenerator token;
	@Autowired
	BCryptPasswordEncoder passwordEncoder;
	
	public ResponseEntity<responseDTO> login(loginRequestDTO loginReq){
		Optional<Registerentity> customer=registerRepo.findByUsername(loginReq.getUsername());
		
		if(customer.isEmpty()) {
			throw new RuntimeException("User not found");
		}
		Registerentity data=customer.get();
		

		if(!passwordEncoder.matches(loginReq.getPassword(),data.getPassword())) {
			
			throw new RuntimeException("invalid password");
		}
			String tokens=token.generateaccessToken(data.getUsername(),data.getId());
			String tokenss=token.generateRefreshToken(data.getUsername(),data.getId());
			String usernames=loginReq.getUsername();
			
				responseDTO response=new responseDTO();
				response.setAccessToken(tokens);
				response.setRefreshToken(tokenss);
				response.setUsername(usernames);
				
				return ResponseEntity.ok(response);

}
}
	

	
	
