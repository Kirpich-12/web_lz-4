const fs = require('fs');

const data = fs.readFileSync('api.txt', 'utf8');
const apiKey = data.trim();
console.log(apiKey);