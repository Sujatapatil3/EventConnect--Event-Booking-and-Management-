package com.eventconnect.config;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordGenerator {

    public static void main(String[] args) {

        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        // Temporary admin password
        String password = "Admin@123";

        System.out.println(encoder.encode(password));
    }
}