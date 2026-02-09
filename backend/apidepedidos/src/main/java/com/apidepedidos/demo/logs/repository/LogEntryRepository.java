package com.apidepedidos.demo.logs.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.apidepedidos.demo.logs.model.LogsEntry;

@Repository
public interface LogEntryRepository extends MongoRepository<LogsEntry, String> {

}
