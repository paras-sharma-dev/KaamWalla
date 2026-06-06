package com.KAAMWALLA.Backend.controller;

import com.KAAMWALLA.Backend.model.Tasker;
import com.KAAMWALLA.Backend.model.TaskerFeedback;
import com.KAAMWALLA.Backend.service.TaskerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/taskers")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class TaskerController {

    @Autowired
    private TaskerService taskerService;

    @PostMapping
    public Tasker createTasker(@RequestBody Tasker tasker) {
        return taskerService.createTasker(tasker);
    }

    @GetMapping
    public List<Tasker> getAllTaskers() {
        return taskerService.getAllTaskers();
    }

    @GetMapping("/available")
    public List<Tasker> getAvailableTaskers(
            @RequestParam String city,
            @RequestParam String area,
            @RequestParam String pincode,
            @RequestParam(required = false) String category
    ) {
        return taskerService.getAvailableTaskers(city, area, pincode, category);
    }

    // 🔥 ADD FEEDBACK API
    @PostMapping("/{taskerId}/feedback")
    public TaskerFeedback addFeedback(
            @PathVariable Long taskerId,
            @RequestBody TaskerFeedback feedback
    ) {
        return taskerService.addFeedback(taskerId, feedback);
    }

    // 🔥 ADMIN FEEDBACK VIEW
    @GetMapping("/feedbacks")
    public List<TaskerFeedback> getAllFeedbacks() {
        return taskerService.getAllFeedbacks();
    }

    @DeleteMapping("/{id}")
    public void deleteTasker(@PathVariable Long id) {
        taskerService.deleteTasker(id);
    }
}