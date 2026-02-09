package com.apidepedidos.demo.logs.model;

import java.time.LocalDateTime;
import java.util.Map;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@Data
@Document(collection = "logs")
public class LogsEntry {
	
	
    @Id private String id;
    private String taskId;
    private String action;
    private String reason;
    private String user;
    private LocalDateTime timestamp;
    
    
    private Map<String, Object> changes;

    public LogsEntry(String taskId, String action, String reason, String user) {
        this.taskId = taskId;
        this.action = action;
        this.reason = reason;
        this.user = user;
        this.timestamp = LocalDateTime.now();
    }
    
    public LogsEntry(String taskId, String action, String reason, String user, Map<String, Object> changes) {
        this.taskId = taskId;
        this.action = action;
        this.reason = reason;
        this.user = user;
        this.timestamp = LocalDateTime.now();
        this.changes = changes;
    }
}