package com.disasterready.controller;

import com.disasterready.dto.KitItemDto;
import com.disasterready.service.KitService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/emergency-kit")
public class KitController {

    private final KitService kit;

    public KitController(KitService kit) {
        this.kit = kit;
    }

    @GetMapping("/items")
    public List<KitItemDto> items() {
        return kit.items();
    }
}
