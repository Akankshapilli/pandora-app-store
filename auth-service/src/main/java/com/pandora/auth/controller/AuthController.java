package com.pandora.auth.controller;

import com.pandora.auth.entity.User;
import com.pandora.auth.security.JwtUtil;
import com.pandora.auth.service.UserService;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;


@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public Map<String, String> register(@RequestBody User user) {

        userService.registerUser(user);

        return Map.of("message", "User registered successfully");
    }

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody User user) {

        User existingUser = userService.findByEmail(user.getEmail());

        if(existingUser == null) {
            throw new RuntimeException("User not found");
        }

        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        if(!encoder.matches(user.getPassword(), existingUser.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        String token = JwtUtil.generateToken(existingUser.getEmail());

        return Map.of("token", token);
    }

    @GetMapping("/test")
    public String test() {
        return "JWT is working!";
    }

    @PutMapping("/make-developer")
    public String makeDeveloper(@RequestParam String email) {

        userService.makeDeveloper(email);

        return "User upgraded to developer";
    }
}