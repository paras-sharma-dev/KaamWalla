package com.KAAMWALLA.Backend.repository;

import com.KAAMWALLA.Backend.model.TaskerFeedback;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskerFeedbackRepository extends JpaRepository<TaskerFeedback, Long> {

   
    List<TaskerFeedback> findByTaskerId(Long taskerId);

    
    List<TaskerFeedback> findAllByOrderByCreatedAtDesc();
}