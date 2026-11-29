package com.disasterready.controller;

import com.disasterready.dto.ResourceDto;
import com.disasterready.dto.ResourceRequest;
import com.disasterready.service.AdminResourceService;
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
@RequestMapping("/api/admin/emergency-resources")
public class AdminResourceController {

    private final AdminResourceService admin;

    public AdminResourceController(AdminResourceService admin) {
        this.admin = admin;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ResourceDto create(@Valid @RequestBody ResourceRequest request) {
        return admin.create(request);
    }

    @PutMapping("/{id}")
    public ResourceDto update(@PathVariable Long id, @Valid @RequestBody ResourceRequest request) {
        return admin.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        admin.delete(id);
    }
}
