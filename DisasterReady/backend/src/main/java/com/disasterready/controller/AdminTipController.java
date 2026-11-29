package com.disasterready.controller;

import com.disasterready.dto.SafetyTipDto;
import com.disasterready.dto.SafetyTipRequest;
import com.disasterready.service.AdminTipService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/safety-tips")
public class AdminTipController {

    private final AdminTipService admin;

    public AdminTipController(AdminTipService admin) {
        this.admin = admin;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public SafetyTipDto create(@Valid @RequestBody SafetyTipRequest request) {
        return admin.create(request);
    }

    @PutMapping("/{id}")
    public SafetyTipDto update(@PathVariable Long id, @Valid @RequestBody SafetyTipRequest request) {
        return admin.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        admin.delete(id);
    }
}
