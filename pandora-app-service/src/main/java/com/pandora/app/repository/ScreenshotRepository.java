package com.pandora.app.repository;

import com.pandora.app.entity.Screenshot;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ScreenshotRepository extends JpaRepository<Screenshot, Long> {

    List<Screenshot> findByAppId(Long appId);

}