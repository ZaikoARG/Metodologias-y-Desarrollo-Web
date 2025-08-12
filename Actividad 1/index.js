process.stdin.setEncoding('utf8'); // Seteando el encoding a UTF-8

let outputSum = 0;

// Definiendo logica para el evento de entrada de datos a través del stdin
process.stdin.on('data', (chunk) => {
    const inputString = chunk.toString().trim().split('\n');
    inputString.forEach(element => {
        if (!isNaN(parseInt(element))) {
            outputSum += parseInt(element);
        }
    });
});

// Definiendo logica para el evento de final de entrada de datos a través del stdin
process.stdin.on("end", () => {
    console.log(outputSum);
});

// Resumiendo el stdin
process.stdin.resume();