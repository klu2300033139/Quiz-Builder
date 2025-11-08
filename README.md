# Quiz Builder - Spring Boot + React + PostgreSQL

This project is a generated starter for a Quiz Builder application:
- Frontend: React (minimal)
- Backend: Spring Boot (Maven) with JPA -> PostgreSQL
- Dockerfiles for frontend & backend
- Helm chart (simplified) that deploys frontend, backend and Postgres

## How to run locally (backend)
You need Java 17 and Maven installed:
```
cd backend
mvn package
java -jar target/*.jar
```

## How to run frontend
```
cd frontend
npm install
npm start
```

## Docker
Build images:
```
docker build -t quiz-backend:local ./backend
docker build -t quiz-frontend:local ./frontend
```

## Helm (example)
Edit helm-chart/values.yaml to update images, then:
```
helm install quiz ./helm-chart
```

Note: This is a starter template. Secure credentials and production readiness steps are required before production use.
