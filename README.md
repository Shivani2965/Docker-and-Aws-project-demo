# Docker & AWS – Full-Stack Application

A full-stack web application built with React and Node.js, containerized using Docker and deployed on AWS using Amazon ECR, ECS Fargate, and an Application Load Balancer.
A real-time, multi-user collaborative code editor that allows multiple users to edit code simultaneously in a shared workspace. Built with React, Monaco Editor, Node.js, Socket.IO and Yjs for real-time code synchronization, and deployed on AWS ECS Fargate using Docker.

## Live Demo

🌐 **[View Live Application](http://docker-Aws-ALB-256706435.ap-northeast-1.elb.amazonaws.com)**

*Note: The current deployment uses HTTP.*

## Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS
- Monaco Editor
- Yjs

### Backend
- Node.js
- Express.js
- Socket.IO
- Y-Socket.IO

### DevOps & Cloud
- Docker
- AWS Elastic Container Registry (ECR)
- AWS Elastic Container Service (ECS – Fargate)
- AWS Application Load Balancer (ALB)
- AWS IAM

## Project Structure

```text
Docker-and-Aws-project-demo/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── public/
│   ├── server.js
│   └── package.json
│
├── Dockerfile
└── .gitignore
```

## Running Locally

### 1. Clone the repository

```bash
git clone https://github.com/Shivani2965/Docker-and-Aws-project-demo.git
```

```bash
cd Docker-and-Aws-project-demo
```

### 2. Set up the frontend

```bash
cd frontend
npm install
npm run dev
```

### 3. Set up the backend

Open another terminal:

```bash
cd backend
npm install
npm run dev
```

Make sure the frontend and backend connection settings are configured correctly for your local environment.

## Docker Setup

Build the Docker image from the project root:

```bash
docker build -t docker-aws-server .
```

Run the container using the port configured in the application:

```bash
docker run -p 3000:3000 docker-aws-server
```

## AWS Deployment Architecture

The application is deployed using the following workflow:

```text
        React Frontend
              |
        Node.js Backend
              |
          Dockerfile
              |
        Docker Image
              |
              v
       Amazon ECR
              |
              v
       Amazon ECS
         (Fargate)
              |
              v
   Application Load Balancer
              |
              v
        Live Application
```

### Deployment Steps

1. Build the application into a Docker image.
2. Authenticate Docker with Amazon ECR.
3. Tag the Docker image.
4. Push the image to the ECR repository.
5. Deploy the image through an ECS Fargate service.
6. Configure an Application Load Balancer to route incoming HTTP traffic to the ECS service.

### Build for AWS

```bash
docker buildx build --platform linux/amd64 -t docker-aws-server --load .
```

### Future Improvements

- Configure HTTPS using AWS Certificate Manager.
- Automate deployments using GitHub Actions (CI/CD).
- Improve deployment monitoring and logging.

## What I Learned

Through this project, I gained practical experience with:

- Containerizing a full-stack application using Docker.
- Building and managing Docker images.
- Pushing container images to Amazon ECR.
- Deploying containerized applications using Amazon ECS and Fargate.
- Configuring an Application Load Balancer.
- Managing AWS IAM permissions and security groups.
- Troubleshooting deployment and connectivity issues.

---

**Author:** Shivani  
**GitHub:** [Shivani2965](https://github.com/Shivani2965)
