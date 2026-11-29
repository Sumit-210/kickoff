package com.kickoff.app.web;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class HealthController {
    private final JdbcTemplate jdbc;

    public HealthController(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("service", "kickoff-backend");
        body.put("time", Instant.now().toString());
        String db;
        try {
            jdbc.queryForObject("select 1", Integer.class);
            db = "UP";
        } catch (Exception e) {
            db = "DOWN";
        }
        body.put("database", db);
        body.put("status", "UP".equals(db) ? "UP" : "DEGRADED");
        return body;
    }
}
