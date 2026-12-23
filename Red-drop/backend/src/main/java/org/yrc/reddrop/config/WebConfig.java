package org.yrc.reddrop.config;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.web.servlet.config.annotation.*;
import org.springframework.web.servlet.resource.PathResourceResolver;

import java.io.IOException;

@Configuration @RequiredArgsConstructor
public class WebConfig implements WebMvcConfigurer {
    @Value("${reddrop.allowed-origin}") private String origin;
    private final AdminAuthInterceptor adminAuth;

    @Override
    public void addCorsMappings(CorsRegistry r) {
        r.addMapping("/api/**").allowedOrigins(origin)
                .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE").allowedHeaders("*");
    }

    @Override
    public void addInterceptors(InterceptorRegistry r) {
        r.addInterceptor(adminAuth).addPathPatterns("/api/admin/**");
    }

    /**
     * Serves the React build from src/main/resources/static. Any path that is not a real file
     * (for example /donate or /admin) returns index.html so React Router can handle it.
     */
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry r) {
        r.addResourceHandler("/**").addResourceLocations("classpath:/static/")
                .resourceChain(true).addResolver(new PathResourceResolver() {
                    @Override
                    protected Resource getResource(String path, Resource location) throws IOException {
                        if (path.startsWith("api/")) return null;
                        Resource file = location.createRelative(path);
                        return file.exists() && file.isReadable() ? file : new ClassPathResource("/static/index.html");
                    }
                });
    }
}