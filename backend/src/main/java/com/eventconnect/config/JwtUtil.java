
package com.eventconnect.config;

import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

// Handles JWT token generation and validation
@Component
public class JwtUtil {

    // Secret key for JWT development
    private final String SECRET_KEY =
            "EventConnectSecretKeyForJwtTokenGeneration2026Secure";

    // Generate signing key
    private SecretKey getSigningKey() {
        return Keys.hmacShaKeyFor(SECRET_KEY.getBytes());
    }

    // Generate JWT token
    public String generateToken(String email) {

        return Jwts.builder()
                .subject(email)
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + 86400000))
                .signWith(getSigningKey())
                .compact();
    }

    // Extract email from token
    public String extractEmail(String token) {
        return getClaims(token).getSubject();
    }

    // Extract claims from token
    private Claims getClaims(String token) {

        return Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    // Validate token
    public boolean validateToken(String token, String email) {

        String tokenEmail = extractEmail(token);

        Date expiration = getClaims(token).getExpiration();

        return tokenEmail.equals(email) &&
               expiration.after(new Date());
    }
}
