package com.pandora.reviewservice.repository;

import com.pandora.reviewservice.entity.Download;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DownloadRepository extends JpaRepository<Download, Long> {

    long countByAppId(Long appId);
}