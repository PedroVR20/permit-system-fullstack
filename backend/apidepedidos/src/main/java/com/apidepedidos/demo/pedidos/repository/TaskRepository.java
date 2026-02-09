package com.apidepedidos.demo.pedidos.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.apidepedidos.demo.pedidos.model.Task;

@Repository
public interface TaskRepository extends MongoRepository<Task, String> {

}
