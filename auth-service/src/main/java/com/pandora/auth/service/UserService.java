package com.pandora.auth.service;

import com.pandora.auth.entity.User;
import com.pandora.auth.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User registerUser(User user) {

        String password = user.getPassword();

        if (!user.getEmail().matches("^[A-Za-z0-9+_.-]+@(.+)$")) {
            throw new IllegalArgumentException("Invalid email format");
        }

        // Password strength validation
        if(password == null ||
                password.length() < 8 ||
                !password.matches(".*[A-Z].*") ||      // at least one uppercase
                !password.matches(".*[a-z].*") ||      // at least one lowercase
                !password.matches(".*\\d.*") ||        // at least one number
                !password.matches(".*[@$!%*?&].*")) {  // at least one special character

            throw new IllegalArgumentException(
                    "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character."
            );
        }

        // Encrypt password
        String encodedPassword = passwordEncoder.encode(password);
        user.setPassword(encodedPassword);

        user.setRole("USER");

        return userRepository.save(user);
    }

    public User findByEmail(String email) {
        return userRepository.findByEmail(email).orElse(null);
    }
    public void makeDeveloper(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setRole("DEVELOPER");

        userRepository.save(user);
    }
}