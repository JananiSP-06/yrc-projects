package com.disasterready.service;

import com.disasterready.dto.KitItemDto;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.io.InputStream;
import java.util.List;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

/** The emergency kit list rarely changes, so it is loaded once from seed/emergency-kit.json. */
@Service
public class KitService {

    private final List<KitItemDto> items;

    public KitService(ObjectMapper mapper) {
        try (InputStream in = new ClassPathResource("seed/emergency-kit.json").getInputStream()) {
            this.items = List.copyOf(mapper.readValue(in, new TypeReference<List<KitItemDto>>() { }));
        } catch (IOException e) {
            throw new IllegalStateException("Could not read seed/emergency-kit.json", e);
        }
    }

    public List<KitItemDto> items() {
        return items;
    }
}
