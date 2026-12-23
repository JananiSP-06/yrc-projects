package org.yrc.reddrop.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;

/** Simple shared-password guard for /api/admin/**. Swap for Spring Security + hashed accounts in production. */
@Component
public class AdminAuthInterceptor implements HandlerInterceptor {
    @Value("${reddrop.admin.password}") private String password;

    @Override
    public boolean preHandle(HttpServletRequest req, HttpServletResponse res, Object handler) throws IOException {
        if ("OPTIONS".equals(req.getMethod())) return true;
        String key = req.getHeader("X-Admin-Key");
        if (key != null && MessageDigest.isEqual(key.getBytes(StandardCharsets.UTF_8),
                password.getBytes(StandardCharsets.UTF_8))) return true;
        res.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Admin key required");
        return false;
    }
}
