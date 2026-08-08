package com.smarthire.controller;

import com.smarthire.entity.User;
import com.smarthire.security.JwtUtil;
import com.smarthire.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody User user) {

        User dbUser = userService.login(user.getEmail(), user.getPassword());

        Map<String, Object> response = new HashMap<>();

        if (dbUser == null) {
            response.put("message", "Invalid Credentials");
            return response;
        }

        String token = JwtUtil.generateToken(
                dbUser.getEmail(),
                dbUser.getRole()
        );

        response.put("message", "Login Success");
        response.put("token", token);
        response.put("user", dbUser);

        return response;
    }
}