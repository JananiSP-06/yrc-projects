package com.disasterready.util;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.TextNode;

/** Section content is stored as JSON text. These helpers convert it to and from structured JSON. */
public final class JsonContent {

    private JsonContent() {
    }

    /** Parses stored text. If it is not valid JSON, the raw text is returned as a JSON string so nothing breaks. */
    public static JsonNode parseOrText(ObjectMapper mapper, String stored) {
        try {
            return mapper.readTree(stored);
        } catch (JsonProcessingException e) {
            return TextNode.valueOf(stored);
        }
    }
}
