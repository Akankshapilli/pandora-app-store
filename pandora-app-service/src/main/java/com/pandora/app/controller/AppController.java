package com.pandora.app.controller;

import com.pandora.app.dto.AppDTO;
import com.pandora.app.dto.AppDetailsDTO;
import com.pandora.app.entity.App;
import com.pandora.app.service.AppService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/apps")
public class AppController {

    private final AppService appService;

    public AppController(AppService appService) {
        this.appService = appService;
    }

    @GetMapping
    public List<AppDTO> getAllApps() {
        return appService.getAllApps();
    }

    @GetMapping("/{id}")
    public AppDetailsDTO getAppDetails(@PathVariable Long id) {
        return appService.getAppDetails(id);
    }

    @GetMapping("/category/{category}")
    public List<App> getAppsByCategory(@PathVariable String category) {
        return appService.getAppsByCategory(category);
    }

    @GetMapping("/search")
    public List<App> searchApps(@RequestParam String name) {
        return appService.searchApps(name);
    }

}
