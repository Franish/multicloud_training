# TaskFlow – Node.js + Docker demo

A small task manager (REST API + web page) built with Node.js and Express.

## Run locally (without Docker)
```bash
npm install
npm start
# open http://localhost:3000
```

## Build the Docker image
```bash
docker build -t YOUR_DOCKERHUB_USERNAME/taskflow:1.0.0 .
```

## Run the container
```bash
docker run -d --name taskflow -p 3000:3000 YOUR_DOCKERHUB_USERNAME/taskflow:1.0.0
```

## Push to Docker Hub
```bash
docker login
docker push YOUR_DOCKERHUB_USERNAME/taskflow:1.0.0
```

## API
| Method | Endpoint         | Description         |
|--------|------------------|---------------------|
| GET    | /health          | Health check        |
| GET    | /api/tasks       | List tasks          |
| POST   | /api/tasks       | Create (`{title}`)  |
| PUT    | /api/tasks/:id   | Update (`{done}`)   |
| DELETE | /api/tasks/:id   | Delete              |
