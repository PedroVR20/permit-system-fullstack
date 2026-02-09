package com.apidepedidos.demo.pedidos.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;

@Data
@Document(collection = "tasks")
public class Task {
    @Id private String id;
    
    private String clientName;
    private String visaApplicationType;
    private String clientId;
    private String file;
    private String agency;
    private String agencyContact;
    private String hiringDate;
    private String state;
    private String casvDateTime;
    private String consulateDateTime;
    private String visaCountry;
    private String status;
    private String processStatus;
}
