package com.smarthire.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;

@Component
public class JwtFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String path = request.getRequestURI();

        System.out.println("======================================");
        System.out.println("JWT FILTER PATH : " + path + " METHOD: " + request.getMethod());
        System.out.println("======================================");

        // 1. CORS PREFLIGHT REQUEST
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            filterChain.doFilter(request, response);
            return;
        }

        // Extract token if present
        String header = request.getHeader("Authorization");
        String token = null;
        if (header != null && header.startsWith("Bearer ")) {
            token = header.substring(7);
        }

        if (token != null && JwtUtil.validateToken(token)) {
            String email = JwtUtil.extractEmail(token);
            String role = JwtUtil.extractRole(token);
            SimpleGrantedAuthority authority = new SimpleGrantedAuthority("ROLE_" + (role != null ? role.toUpperCase() : "USER"));
            UsernamePasswordAuthenticationToken authToken =
                    new UsernamePasswordAuthenticationToken(email, null, Collections.singletonList(authority));
            SecurityContextHolder.getContext().setAuthentication(authToken);
        }

        // 2. PUBLIC USER & JOB APIs (Public endpoints)
        boolean isPublicUserApi = path.equals("/users") || path.equals("/users/login") ||
                path.equals("/api/users") || path.equals("/api/users/register") || path.equals("/api/users/login");

        boolean isPublicJobApi = "GET".equalsIgnoreCase(request.getMethod()) &&
                (path.startsWith("/jobs") || path.startsWith("/api/jobs"));

        boolean isPublicAppTestApi = path.equals("/applications/test") || path.equals("/api/applications/test");

        if (isPublicUserApi || isPublicJobApi || isPublicAppTestApi) {
            filterChain.doFilter(request, response);
            return;
        }

        // 3. PROTECTED ENDPOINTS
        if (token == null || !JwtUtil.validateToken(token)) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.getWriter().write("{\"message\": \"Missing or invalid token\"}");
            return;
        }

        filterChain.doFilter(request, response);
    }
}