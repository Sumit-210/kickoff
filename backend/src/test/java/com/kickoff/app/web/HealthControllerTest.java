package com.kickoff.app.web;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;

class HealthControllerTest {

    @Test
    void reportsUpWhenDatabaseAnswers() {
        JdbcTemplate jdbc = mock(JdbcTemplate.class);
        when(jdbc.queryForObject(anyString(), eq(Integer.class))).thenReturn(1);
        Map<String, Object> body = new HealthController(jdbc).health();
        assertEquals("UP", body.get("status"));
        assertEquals("UP", body.get("database"));
    }

    @Test
    void reportsDegradedWhenDatabaseFails() {
        JdbcTemplate jdbc = mock(JdbcTemplate.class);
        when(jdbc.queryForObject(anyString(), eq(Integer.class))).thenThrow(new RuntimeException("down"));
        Map<String, Object> body = new HealthController(jdbc).health();
        assertEquals("DEGRADED", body.get("status"));
        assertEquals("DOWN", body.get("database"));
    }
}
