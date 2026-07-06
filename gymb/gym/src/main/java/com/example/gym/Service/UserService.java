package com.example.gym.Service;

import com.example.gym.Config.JwtService;
import com.example.gym.Entity.Users;
import com.example.gym.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    @Autowired
    private JwtService jwtService;
    @Autowired
    private AuthenticationManager authenticationManager;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private UserRepository userRepository;
    public String registerUser(Users users) {
        if (userRepository.existsById(users.getEmail())) {
            throw new RuntimeException("User already exists");
        }
        users.setPassword(passwordEncoder.encode(users.getPassword()));
        userRepository.save(users);
        return "User registered successfully";
    }

    public String loginUser(Users users) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        users.getEmail(),
                        users.getPassword()
                )
        );

        String token = jwtService.generateToken(users.getEmail());

        return token;

    }
}
