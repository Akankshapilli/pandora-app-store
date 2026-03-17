package com.pandora.app.repository;

import com.pandora.app.entity.App;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface AppRepository extends JpaRepository<App, Long> {

    List<App> findByNameContainingIgnoreCase(String name);

    List<App> findByCategory(String category);

    @Query("SELECT a FROM App a WHERE " +
            "LOWER(a.name) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
            "OR LOWER(a.category) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<App> searchApps(@Param("keyword") String keyword);
}