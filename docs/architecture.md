# Architecture

## High Level Architecture

Client
    |
API Gateway
    |
Lambda Handler
    |
Service Layer
    |
Repository Layer
    |
DynamoDB

## Components

### API Gateway

Receives HTTP requests.

### Lambda

Business entry point.

### Service Layer

Contains business logic.

### Repository Layer

Handles database operations.

### DynamoDB

Stores order information.