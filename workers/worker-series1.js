const FibonacciSeries = require('./math-logic/fibonacci-series.js');
let faboc = new FibonacciSeries();
calculateFibonacciValue
process.on('message', (number)=> {
    let fanum = faboc.calculateFibonacciValue(number)
    console.log(`fibonacci worker pid ${process.pid}`);
    process.send(fanum)
})