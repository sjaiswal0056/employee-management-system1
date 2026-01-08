package com.example.demo.model;

import jakarta.persistence.*;

@Entity
@Table(name = "work_assignments")
public class WorkAssignment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;
    private String status;   // Assigned, In Progress, Completed

    @ManyToOne
    @JoinColumn(name = "employee_id")
    private Employee employee;

    public WorkAssignment() {}

    public WorkAssignment(String title, String description, String status, Employee employee) {
        this.title = title;
        this.description = description;
        this.status = status;
        this.employee = employee;
    }

    // Getters & Setters
    public Long getId() { return id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Employee getEmployee() { return employee; }
    public void setEmployee(Employee employee) { this.employee = employee; }
}
