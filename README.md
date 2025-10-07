# Library Backend (Spring Boot)

## What you get
- Spring Boot REST API to manage books (CRUD).
- Auto-creates `library` database and `book` table on startup (MySQL).
- Default DB credentials: username `root`, password `root`.
- Server port: 8080

## Run locally (VS Code)
1. Make sure Java 17+, Maven, and MySQL are installed.
2. Start MySQL server.
3. (Optional) Change DB credentials in `src/main/resources/application.properties`.
4. Open project in VS Code.
5. In terminal run:
```
mvn spring-boot:run
```
6. Test endpoints with Postman or curl:
- `GET http://localhost:8080/api/books`
- `POST http://localhost:8080/api/books` (JSON body)
- `PUT http://localhost:8080/api/books/{id}`
- `DELETE http://localhost:8080/api/books/{id}`

Example POST body:
```json
{
  "title": "The Alchemist",
  "author": "Paulo Coelho",
  "genre": "Fiction",
  "publishedYear": 1988
}
```
