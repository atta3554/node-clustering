# Node.js Clustering with Express (Educational Demo)

This project is a simple **educational/experimental example** demonstrating how to use Node.js **cluster module** to take advantage of **multi-core CPUs**.

The application forks multiple worker processes equal to the number of available CPU cores. Each worker runs an **Express server** and listens for HTTP requests.

This approach allows Node.js applications to handle more load by utilizing multiple CPU cores.

---

## How It Works

Node.js normally runs on a **single thread**, meaning it only uses one CPU core.  
Using the **cluster module**, we can create multiple worker processes that share the same server port.

### Master Process

When the application starts:

- The **master process** detects the number of CPU cores.
- It **forks a worker process for each CPU core**.
- The master process manages the workers.

### Worker Processes

Each worker:

- Starts an **Express server**
- Listens for incoming **HTTP requests**
- Handles requests independently

Node.js automatically distributes incoming connections between workers.

---

## Installation

Clone the repository and install dependencies:

```bash
npm install
```

## Running the Application

Start the server with:

`node index.js`

When the application starts, you should see logs indicating that multiple workers were created.
Example:

```
Master 1234 is running
Forking for 8 CPUs
Worker 1235 started
Worker 1236 started
Worker 1237 started
...
```

## Testing the Cluster

Open your browser and visit:
`http://localhost:3000`

Refresh multiple times and observe the process ID (PID) in the response.
You will see that different workers handle different requests.

## Why Use Clustering?

### Benefits:

Utilizes all CPU cores
Improves throughput
Handles more concurrent requests
Provides basic process isolation

## Notes

This is a learning/demo project.
In production environments, clustering is often combined with:
PM2
Docker
Load balancers (NGINX / HAProxy)
