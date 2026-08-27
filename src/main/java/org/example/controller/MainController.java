package org.example.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class MainController {

    @GetMapping({"/", "/map"})
    public String showMapPage() {
        return "flat-map";
    }

    @GetMapping("/sphere")
    public String showSphere() {
        return "sphere";
    }
}


