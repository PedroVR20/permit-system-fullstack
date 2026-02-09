package com.apidepedidos.demo.configs;

import org.springframework.boot.autoconfigure.mongo.MongoProperties;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.data.mongodb.MongoDatabaseFactory;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.SimpleMongoClientDatabaseFactory;

@Configuration
public class MultipleMongoConfig {

    @Primary
    @Bean(name = "pedidosProperties")
    @ConfigurationProperties(prefix = "spring.data.mongodb")
    public MongoProperties getPedidosProperties() {
        return new MongoProperties();
    }

    @Bean(name = "logsProperties")
    @ConfigurationProperties(prefix = "mongodb.logs")
    public MongoProperties getLogsProperties() {
        return new MongoProperties();
    }

    @Primary
    @Bean(name = "mongoTemplate")
    public MongoTemplate pedidosMongoTemplate() {
        return new MongoTemplate(pedidosFactory(getPedidosProperties()));
    }

    @Bean(name = "logsMongoTemplate")
    public MongoTemplate logsMongoTemplate() {
        return new MongoTemplate(logsFactory(getLogsProperties()));
    }

    @Primary
    @Bean
    public MongoDatabaseFactory pedidosFactory(MongoProperties mongo) {
        return new SimpleMongoClientDatabaseFactory(mongo.getUri());
    }

    @Bean
    public MongoDatabaseFactory logsFactory(MongoProperties mongo) {
        return new SimpleMongoClientDatabaseFactory(mongo.getUri());
    }
}
