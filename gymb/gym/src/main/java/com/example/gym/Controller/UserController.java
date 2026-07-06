package com.example.gym.Controller;

import com.example.gym.Entity.Users;
import com.example.gym.Service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/users")
@RestController
public class UserController {
    @Autowired
    private UserService userService;
    @PostMapping("/register")
    public String registerUser(@RequestBody Users users) {
        return userService.registerUser(users);
    }

    @PostMapping("/login")
    public String loginUser(@RequestBody Users users) {
        return userService.loginUser(users);
    }
}
