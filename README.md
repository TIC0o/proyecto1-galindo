# Proyecto 1 — TODOS API (HTML+CSS+JS)

Interfaz simple para consumir la API:
- Base: https://todoapitest.juansegaliz.com
- Swagger: https://todoapitest.juansegaliz.com/swagger/index.html

## Ejecutar sin Docker
Abre `index.html` o levanta un server local:
```
python -m http.server 8080
# http://localhost:8080
```

## Docker (build + run)
```
docker compose -f docker-compose.build.yml up --build -d
# http://localhost:8081
```

## Docker (solo run imagen publicada)
```
export DOCKERHUB_USER=tuusuario
docker compose -f docker-compose.run.yml up -d
```

## Endpoints cubiertos
GET /todos, GET /todos/{id}, POST /todos, PUT /todos/{id}, DELETE /todos/{id}

## Notas importantes
- La prioridad se limita a **1..3** en el UI.
- Si ves fechas `0001-01-01` al hacer GET, viene así desde la API de demo (en POST se ve fecha real).
