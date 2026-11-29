package com.disasterready;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class DisasterReadyApplication {

    public static void main(String[] args) {
        SpringApplication.run(DisasterReadyApplication.class, args);
    }
}
