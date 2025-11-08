package com.example.quiz.controller;

import com.example.quiz.model.Quiz;
import com.example.quiz.repository.QuizRepository;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@RestController
@RequestMapping("/api")
public class QuizController {

    @Autowired
    private QuizRepository repo;

    @GetMapping("/quizzes")
    public List<Quiz> all(){ return repo.findAll(); }

    @PostMapping("/quizzes")
    public ResponseEntity<Quiz> create(@RequestBody Quiz q){
        Quiz saved = repo.save(new Quiz(q.getTitle(), q.getCreatedBy()));
        return ResponseEntity.status(201).body(saved);
    }

    @DeleteMapping("/quizzes/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id){
        repo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
