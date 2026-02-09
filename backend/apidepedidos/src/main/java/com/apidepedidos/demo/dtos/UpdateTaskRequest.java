package com.apidepedidos.demo.dtos;
import lombok.Data;

@Data
public class UpdateTaskRequest {
   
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
    
    private String editReason;
}