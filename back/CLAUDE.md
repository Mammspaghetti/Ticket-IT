# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Ticket-IT is a Spring Boot 4.2 REST API for managing the lifecycle of IT support tickets. It uses Java 21 and Maven, and it was created in Eclipse/STS (`.project`, `.classpath` and `.settings/` are IDE files and are git-ignored). Comments in `pom.xml` are written in French.

## Commands

Use the Maven wrapper. On Windows, run `mvnw.cmd` instead of `./mvnw`.

```bash
./mvnw spring-boot:run                    # run the app on http://localhost:8080
./mvnw clean package                      # build the jar into target/
./mvnw test                               # run all tests
./mvnw test -Dtest=TicketItApplicationTests              # run one test class
./mvnw test -Dtest=TicketItApplicationTests#contextLoads # run one test method
```

No linter or formatter is configured.

## Architecture

All code lives under the base package `com.example.demo`. Ticket code is grouped by feature in `com.example.demo.ticket`, which follows the usual Spring layers: Controller → Service → Repository → Entity.

- `Ticket` is the JPA entity, mapped to the `tickets` table. Its fields are `id` (an IDENTITY key), `title`, `description` and `status`.
- `TicketStatus` lists the lifecycle states: `OPEN`, `IN_PROGRESS`, `RESOLVED` and `CLOSED`. They are stored as strings (`EnumType.STRING`), so renaming a constant breaks rows that already exist.
- `TicketRepository` is a plain `JpaRepository<Ticket, Long>`.
- `TicketController` and `TicketService` are **empty stubs**. They are not annotated yet (`@RestController` / `@Service`), so the app has no REST endpoints yet. Status-transition rules belong in `TicketService`.
- The `spring-boot-starter-validation` dependency is present, but the entity has no constraint annotations yet.

## Persistence and runtime

- The database is an **in-memory** H2 database (`jdbc:h2:mem:ticketsdb`, user `sa`, no password). All data is lost when the app restarts. Hibernate creates the schema with `ddl-auto=update`, and there are no migration tools.
- The H2 web console is at `/h2-console`. In Spring Boot 4 it comes from the separate `spring-boot-h2console` dependency.
- `spring.jpa.open-in-view=false`: lazy associations must be loaded inside the service or transaction layer, not in controllers.
- `show-sql=true` prints every SQL statement to the console.
- Spring Boot 4 renamed some starters. For example, the web starter is `spring-boot-starter-webmvc`, not `spring-boot-starter-web`. Check the Boot 4 names before you add a dependency.
