console.log(process.argv)

let mode = process.argv[2];

if (!mode) {
  throw new Error('debes especificar el modo con "node dist/main.js csv" o "node dist/main.js txt"')
}

mode = mode.trim();

if (!['csv', 'txt'].includes(mode)) {
  throw new Error('debes especificar el modo con "node dist/main.js csv" o "node dist/main.js txt"')
}

console.log(`Listando usuarios desde ${mode}...`);

// Llamada a listUsers...