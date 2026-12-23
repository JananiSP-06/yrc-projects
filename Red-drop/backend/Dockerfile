FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /api
COPY pom.xml ./
RUN mvn -q -B dependency:go-offline
COPY src ./src
RUN mvn -q -B package -DskipTests

FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /api/target/reddrop-1.0.0.jar app.jar
ENV JAVA_TOOL_OPTIONS="-XX:+UseSerialGC -XX:MaxRAMPercentage=70"
EXPOSE 8080
CMD ["java", "-jar", "app.jar"]