const cluster = require('cluster')
const os = require('os')
const express = require('express')

const FibonacciSeries = require('./math-logic/fibonacci-series.js');
let faboc = new FibonacciSeries();

if(cluster.isMaster) {
    
    console.log(`master process with pid ${process.pid}`);

    const worker1 = requre('child_process').fork('./workers/worker-series1')
    const worker2 = requre('child_process').fork('./workers/worker-series2')

    console.log(`child process with pid ${worker1.pid}`)
    console.log(`child process with pid ${worker2.pid}`)
    cluster.on('online', worker => {
        console.log(`worker with id ${worker.id} and process id of ${worker.process.pid} is running successfully`)
    })

    cluster.on('exit', worker=> {
        console.log(`worker with id ${worker.id} and process id of ${worker.process.pid} has finished. starting new one`);
        cluster.fork()
    })  
}

else {
    const app = express()

    app.get('/', (req, res) => {
        console.log(`requested accepted by worker of id ${cluster.worker.process.pid}`)
        let number = faboc.calculateFibonacciValue(req.query.number);
        res.send(`<h1>${number}</h1>`)
    })

    app.listen('3000', ()=> console.log('express is running on 3000'));
}