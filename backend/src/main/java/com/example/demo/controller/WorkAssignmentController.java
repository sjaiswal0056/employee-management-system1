package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.model.Employee;
import com.example.demo.model.WorkAssignment;
import com.example.demo.repository.EmployeeRepository;
import com.example.demo.repository.WorkAssignmentRepository;

@RestController
@RequestMapping("/api/work")
@CrossOrigin(origins = "http://localhost:3000")
public class WorkAssignmentController {

    @Autowired
    private WorkAssignmentRepository workRepo;

    @Autowired
    private EmployeeRepository employeeRepo;

    // Assign work to employee
    @PostMapping("/{employeeId}")
    public WorkAssignment assignWork(
            @PathVariable Long employeeId,
            @RequestBody WorkAssignment work) {

        Employee emp = employeeRepo.findById(employeeId).orElseThrow();
        work.setEmployee(emp);
        work.setStatus("Assigned");
        return workRepo.save(work);
    }

    // Get work by employee
    @GetMapping("/employee/{employeeId}")
    public List<WorkAssignment> getWorkByEmployee(@PathVariable Long employeeId) {
        return workRepo.findByEmployeeId(employeeId);
    }
}
