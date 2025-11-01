
# Kubernetes Intro

This project demonstrates the process of containerizing a simple Node.js API using Docker and deploying it on Kubernetes using Minikube. It combines Docker image building, container orchestration, and Kubernetes deployment automation.

---

## Project Setup

### 1. Repository Initialization
I started by creating a GitHub repository named **Kubernetes Intro**.  
After cloning it to my local environment, I initialized the Node.js project:

```bash
npm init -y
````

This generated the `package.json` and `package-lock.json` files required for dependency management.

---

### 2. Application Setup

An `index.js` file was created containing a basic **Express** server with endpoints for health and readiness checks (`/healthz` and `/readyz`) and a root route returning JSON data.
This API serves as the workload to be containerized and deployed.

---

## Docker Configuration

### Dockerfile

A `Dockerfile` was created to define the build steps for the Node.js application container.
It specifies:

* The **base image** (`node:18-alpine`)
* The **working directory** (`/app`)
* **Dependencies installation** using `npm ci`
* Copying of source code
* Setting a non-root user
* Exposing port `3000`
* Running the app in production mode

This file allows Docker to build a consistent and reproducible container image for the API.

---

## Docker Compose

A `docker-compose.yaml` file was added to streamline container management during local development.

**Purpose of Docker Compose:**
it is for simplifying **multi-container development and testing**.
It allows you to:

* Define and run multiple containers together (services)
* Map ports and environment variables easily
* Rebuild and restart containers with one command

In this setup, the compose file automates building and running the Node.js container locally using:

```bash
docker compose up --build
```

---

## Kubernetes Configuration

A `k8s/` directory was created to store the Kubernetes manifests.

### 1. Deployment File

The `deployment.yaml` file defines the **desired state** of the application:

* Specifies the Docker image to use
* Sets the number of replicas (pods)
* Manages rolling updates

### 2. Service File

The `service.yaml` file exposes the deployment to the cluster network.

* It defines a **NodePort service**, making the app accessible externally through a specific port on the Minikube IP.

Together, these manifests describe how the application should run inside a Kubernetes cluster.

---

## Deployment Automation

I created a `deploy.sh` script to automate the full workflow:

1. Builds the Docker image.
2. Pushes it to Docker Hub.
3. Applies Kubernetes manifests (`deployment.yaml` and `service.yaml`).
4. Retrieves pods and service information.

This script removes the need to manually execute each step, ensuring a consistent deployment process.

---

## Running the Application
To start minikube:


```bash
minkube start
```

To build and deploy everything:


```bash
npm run deploy
```

This triggers `deploy.sh`, which:

* Builds and pushes the Docker image.
* Applies the Kubernetes configuration.
* Starts the pods and services.

After deployment, the service can be accessed via:

```bash
minikube service kubernetes-intro-api-service
```
![the services output](./services-output.png)
![tree view](./tree-view.png)


This opens the application in the browser using the service URL (e.g., `http://127.0.0.1:60127`).

---

## Verification

To confirm that everything is running correctly:

```bash
kubectl get pods
kubectl get services
```

Expected output:

* All pods show **STATUS: Running**
* The service is listed as **TYPE: NodePort**, with ports correctly mapped (e.g., `3000:32546/TCP`)

---

## THE Key Takeaways

* **Docker** handles the packaging of the application into containers.
* **Docker Compose** simplifies local container orchestration during development.
* **Kubernetes** manages container deployment, scaling, and networking in a cluster.
* **Minikube** provides a local Kubernetes environment for testing before deploying to production.
* The **deploy.sh** script automates the entire pipeline, from building the Docker image to applying Kubernetes manifests.






