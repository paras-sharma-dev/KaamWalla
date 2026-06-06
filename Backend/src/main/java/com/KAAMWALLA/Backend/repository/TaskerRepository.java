package com.KAAMWALLA.Backend.repository;

import com.KAAMWALLA.Backend.model.Tasker;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskerRepository extends JpaRepository<Tasker, Long> {

    List<Tasker> findByCityIgnoreCaseOrAreaIgnoreCaseOrPincode(
            String city,
            String area,
            String pincode
    );

    List<Tasker> findByCategoryIgnoreCaseAndCityIgnoreCaseOrCategoryIgnoreCaseAndAreaIgnoreCaseOrCategoryIgnoreCaseAndPincode(
            String category1,
            String city,
            String category2,
            String area,
            String category3,
            String pincode
    );

    List<Tasker> findAllByOrderByAverageRatingDescFeedbackCountDesc();
}