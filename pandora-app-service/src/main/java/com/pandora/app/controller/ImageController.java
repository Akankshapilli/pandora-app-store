package com.pandora.app.controller;

import org.springframework.core.io.ClassPathResource;
import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/screenshots")
public class ImageController {

    @GetMapping("/app/{appId}")
    public List<String> getScreenshots(@PathVariable String appId) throws Exception {

        ClassPathResource resource = new ClassPathResource("static/screenshots/" + appId);

        File folder = resource.getFile();

        List<String> images = new ArrayList<>();

        for (File file : folder.listFiles()) {
            images.add("/screenshots/" + appId + "/" + file.getName());
        }

        return images;
    }
}