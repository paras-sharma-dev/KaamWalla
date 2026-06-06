package com.KAAMWALLA.Backend.service;

import com.KAAMWALLA.Backend.model.Tasker;
import com.KAAMWALLA.Backend.model.TaskerFeedback;
import com.KAAMWALLA.Backend.repository.TaskerFeedbackRepository;
import com.KAAMWALLA.Backend.repository.TaskerRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskerService {

    private final TaskerRepository taskerRepository;
    private final TaskerFeedbackRepository feedbackRepository;

    public TaskerService(
            TaskerRepository taskerRepository,
            TaskerFeedbackRepository feedbackRepository
    ) {
        this.taskerRepository = taskerRepository;
        this.feedbackRepository = feedbackRepository;
    }

   
    public Tasker createTasker(Tasker tasker) {
        if (tasker.getAverageRating() == null) {
            tasker.setAverageRating(0.0);
        }

        if (tasker.getFeedbackCount() == null) {
            tasker.setFeedbackCount(0);
        }

        return taskerRepository.save(tasker);
    }

    
    public List<Tasker> getAllTaskers() {
        return taskerRepository.findAllByOrderByAverageRatingDescFeedbackCountDesc();
    }

    
    public void deleteTasker(Long id) {
        taskerRepository.deleteById(id);
    }

   
    public List<Tasker> getAvailableTaskers(
            String city,
            String area,
            String pincode,
            String category
    ) {
        List<Tasker> taskers;

        if (category != null && !category.isBlank()) {
            taskers = taskerRepository
                    .findByCategoryIgnoreCaseAndCityIgnoreCaseOrCategoryIgnoreCaseAndAreaIgnoreCaseOrCategoryIgnoreCaseAndPincode(
                            category, city,
                            category, area,
                            category, pincode
                    );
        } else {
            taskers = taskerRepository.findByCityIgnoreCaseOrAreaIgnoreCaseOrPincode(
                    city,
                    area,
                    pincode
            );
        }

       
        taskers.sort((t1, t2) -> {
            double r1 = t1.getAverageRating() != null ? t1.getAverageRating() : 0.0;
            double r2 = t2.getAverageRating() != null ? t2.getAverageRating() : 0.0;

            int c1 = t1.getFeedbackCount() != null ? t1.getFeedbackCount() : 0;
            int c2 = t2.getFeedbackCount() != null ? t2.getFeedbackCount() : 0;

            int ratingCompare = Double.compare(r2, r1);

            if (ratingCompare != 0) {
                return ratingCompare;
            }

            return Integer.compare(c2, c1);
        });

        return taskers;
    }

    // Add feedback and update rating
    public TaskerFeedback addFeedback(Long taskerId, TaskerFeedback feedback) {
        if (feedback.getStars() == null || feedback.getStars() < 1 || feedback.getStars() > 5) {
            throw new RuntimeException("Stars must be between 1 and 5");
        }

        Tasker tasker = taskerRepository.findById(taskerId)
                .orElseThrow(() -> new RuntimeException("Tasker not found"));

        feedback.setTaskerId(taskerId);

        TaskerFeedback savedFeedback = feedbackRepository.save(feedback);

        List<TaskerFeedback> allFeedbacks = feedbackRepository.findByTaskerId(taskerId);

        double average = allFeedbacks.stream()
                .mapToInt(TaskerFeedback::getStars)
                .average()
                .orElse(0.0);

        tasker.setAverageRating(average);
        tasker.setFeedbackCount(allFeedbacks.size());

        taskerRepository.save(tasker);

        return savedFeedback;
    }

    
    public List<TaskerFeedback> getAllFeedbacks() {
        return feedbackRepository.findAllByOrderByCreatedAtDesc();
    }
}