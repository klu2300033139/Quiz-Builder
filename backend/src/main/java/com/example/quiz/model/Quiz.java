package com.example.quiz.model;

import jakarta.persistence.*;

@Entity
@Table(name = "quizzes")
public class Quiz {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private String createdBy;
    public Quiz() {}
    public Quiz(String title, String createdBy){ this.title = title; this.createdBy = createdBy; }
    public Long getId(){ return id; }
    public String getTitle(){ return title; }
    public String getCreatedBy(){ return createdBy; }
    public void setTitle(String t){ this.title = t; }
    public void setCreatedBy(String c){ this.createdBy = c; }
}
