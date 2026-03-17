package com.pandora.app.service;

import com.pandora.app.dto.AppDTO;
import com.pandora.app.dto.AppDetailsDTO;
import com.pandora.app.entity.App;
import com.pandora.app.entity.Screenshot;
import com.pandora.app.repository.AppRepository;
import com.pandora.app.repository.ScreenshotRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AppService {

    private final AppRepository appRepository;
    private final ScreenshotRepository screenshotRepository;

    public AppService(AppRepository appRepository,
                      ScreenshotRepository screenshotRepository) {
        this.appRepository = appRepository;
        this.screenshotRepository = screenshotRepository;
    }

    public List<AppDTO> getAllApps() {
        return appRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .toList();
    }

    public AppDetailsDTO getAppDetails(Long id) {
        App app = appRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("App not found"));

        List<String> screenshots = screenshotRepository
                .findByAppId(app.getId())
                .stream()
                .map(Screenshot::getImageUrl)
                .toList();

        return new AppDetailsDTO(
                app.getId(),
                app.getName(),
                app.getDescription(),
                app.getRating(),
                app.getSize(),
                app.getInstalls(),
                app.getCategory(),
                app.getIconUrl(),
                screenshots
        );
    }

    public List<App> getAppsByCategory(String category) {
        return appRepository.findByCategory(category);
    }

    public List<App> searchApps(String name) {
        return appRepository.findByNameContainingIgnoreCase(name);
    }

    public List<AppDTO> getTopRatedApps(List<Long> appIds) {
        return appRepository.findAllById(appIds)
                .stream()
                .map(this::mapToDTO)
                .toList();
    }

    private AppDTO mapToDTO(App app) {
        return new AppDTO(
                app.getId(),
                app.getName(),
                app.getRating(),
                app.getInstalls(),
                app.getCategory(),
                app.getIconUrl()
        );
    }

}