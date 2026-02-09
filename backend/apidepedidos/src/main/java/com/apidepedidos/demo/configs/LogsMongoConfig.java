package com.apidepedidos.demo.configs;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.mongodb.repository.config.EnableMongoRepositories;

@Configuration
@EnableMongoRepositories(
    basePackages = "com.apidepedidos.demo.logs.repository", 
    mongoTemplateRef = "logsMongoTemplate")           
public class LogsMongoConfig {

}
