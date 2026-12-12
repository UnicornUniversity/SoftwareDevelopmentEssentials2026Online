const cache = {};

function fibonacci(n){
    if (cache[n] !== undefined){
        return cache[n];
    }

    let result;
    switch (n){
        case 0: result = 0; break;
        case 1: result = 1; break;
        default: result = fibonacci(n - 1) + fibonacci(n - 2); break;
    }

    cache[n] = result;

    return result;
}

console.log(fibonacci(500));