package org.example.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class MainController {

    @GetMapping({"/", "/map"})
    public String showMapPage() {
        // ИСПРАВЛЕНО: теперь сервер возвращает именно плоскую кибер-карту flat-map
        return "flat-map";
    }

    @GetMapping("/sphere")
    public String showSphere() {
        return "sphere";
    }
}


