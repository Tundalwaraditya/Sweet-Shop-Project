# SweetShop Backend (Production-ready scaffold)

This is a ready-to-run Spring Boot backend implementing:
- JWT authentication
- Role-based access (ROLE_USER, ROLE_ADMIN)
- Sweets CRUD, purchase and restock flows
- Concurrency-safe transactional operations
- Seeded admin and user accounts (admin/adminpass, user/userpass)

## Run with Docker Compose
1. Install Docker.
2. From this project root:
   ```
   docker compose up --build
   ```
3. Backend: http://localhost:8080
   Example: GET /api/sweets

## Local development (without Docker)
- Requires Java 17 and Postgres running locally.
- Configure DB in src/main/resources/application.yml
- Build and run:
  ```
  mvn clean package
  mvn spring-boot:run
  ```

## Testing
- Run `mvn test`

## Notes
- Replace `jwt.secret` in application.yml with a secure random string in production.
- Passwords are stored using BCrypt.
- Admin user is seeded: username=admin password=adminpass

