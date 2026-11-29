package com.disasterready.controller;

import com.disasterready.dto.DisasterDto;
import com.disasterready.dto.DisasterRequest;
import com.disasterready.dto.SectionDto;
import com.disasterready.dto.SectionRequest;
import com.disasterready.service.AdminDisasterService;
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

/** Administrators only (enforced in SecurityConfig for everything under /api/admin). */
@RestController
@RequestMapping("/api/admin")
public class AdminDisasterController {

    private final AdminDisasterService admin;

    public AdminDisasterController(AdminDisasterService admin) {
        this.admin = admin;
    }

    @PostMapping("/disasters")
    @ResponseStatus(HttpStatus.CREATED)
    public DisasterDto create(@Valid @RequestBody DisasterRequest request) {
        return admin.create(request);
    }

    @PutMapping("/disasters/{id}")
    public DisasterDto update(@PathVariable Long id, @Valid @RequestBody DisasterRequest request) {
        return admin.update(id, request);
    }

    @DeleteMapping("/disasters/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        admin.delete(id);
    }

    @PostMapping("/disasters/{id}/sections")
    @ResponseStatus(HttpStatus.CREATED)
    public SectionDto addSection(@PathVariable Long id, @Valid @RequestBody SectionRequest request) {
        return admin.addSection(id, request);
    }

    @PutMapping("/sections/{sectionId}")
    public SectionDto updateSection(@PathVariable Long sectionId, @Valid @RequestBody SectionRequest request) {
        return admin.updateSection(sectionId, request);
    }

    @DeleteMapping("/sections/{sectionId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteSection(@PathVariable Long sectionId) {
        admin.deleteSection(sectionId);
    }
}
