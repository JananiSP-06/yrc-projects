package com.disasterready.controller;

import com.disasterready.dto.SafetyTipDto;
import com.disasterready.service.SafetyTipService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/safety-tips")
public class SafetyTipController {

    private final SafetyTipService tips;

    public SafetyTipController(SafetyTipService tips) {
        this.tips = tips;
    }

    @GetMapping
    public List<SafetyTipDto> list() {
        return tips.list();
    }

    @GetMapping("/daily")
    public SafetyTipDto daily() {
        return tips.daily();
    }

    @GetMapping("/disaster/{disasterId}")
    public List<SafetyTipDto> byDisaster(@PathVariable Long disasterId) {
        return tips.byDisaster(disasterId);
    }

    @GetMapping("/stage/{stage}")
    public List<SafetyTipDto> byStage(@PathVariable String stage) {
        return tips.byStage(stage);
    }
}
