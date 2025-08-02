# NAGP 2025 – Kubernetes & DevOps Assignment

## Overview

This project implements a **multi-tier architecture** deployed on Kubernetes:

- **Service API Tier**: Node.js + Express microservice
- **Database Tier**: PostgreSQL with persistent storage
- API fetches data from the database via `/data` endpoint

---

## Architecture

- **API Tier**:

  - 4 replicas
  - Exposed externally via Ingress / LoadBalancer
  - DB configuration via ConfigMap
  - DB password stored in Kubernetes Secret

- **Database Tier**:
  - 1 replica
  - Persistent storage using PVC
  - Internal access only (ClusterIP service)
  - Preloaded with 10 sample records

---

## Tech Stack

- **Language/Framework**: Node.js + Express
- **Database**: PostgreSQL
- **Containerization**: Docker
- **Orchestration**: Kubernetes on GCP (Google Kubernetes Engine)

---

## Repository Contents

- `Dockerfile` – API service container build file
- `Dockerfile.postgress` – custom PostgreSQL build file
- `init.sql` – SQL script executed at container startup to:
  - Create the database and tables
  - Inserts 10 sample user records
- Kubernetes YAML manifests:
  - `api-deployment.yaml`
  - `api-service.yaml`
  - `db-configmap.yaml`
  - `db-deployment.yaml`
  - `db-service.yaml`
  - `db-secret.yaml`
  - `db-pvc.yaml`
  - `ingress.yaml`
- Application source code

---

## Docker Hub Images

- API: https://hub.docker.com/repository/docker/harpreetsaggu04/api-service
- PostgreSQL: https://hub.docker.com/repository/docker/harpreetsaggu04/db-service

---

## API Endpoint

Once deployed, the API is accessible via:
http://34.63.114.200/data (IP will vary for different deployments)

## Deployment Steps

1. Create Secret
   kubectl apply -f db-secret.yaml

2. Create ConfigMap
   kubectl apply -f db-configmap.yaml

3. Create Persistent Volume Claim for DB
   kubectl apply -f db-pvc.yaml

4. Deploy PostgreSQL
   kubectl apply -f db-deployment.yaml
   kubectl apply -f db-service.yaml

5. Deploy API Service
   kubectl apply -f api-deployment.yaml
   kubectl apply -f api-service.yaml

6. Deploy Ingress
   kubectl apply -f ingress.yaml

## Proof of Deployment

- `kubectl get all shows all objects deployed and running`
- `API /data endpoint returns DB records`
- `Pods auto-recreate on deletion`
- `DB retains data after restart due to PVC`
