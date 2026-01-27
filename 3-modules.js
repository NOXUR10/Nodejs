// CommonJS, every file is a module (by default) 
// Modules = Encapsulated code (only share min)
const names = require('./4-names');
const sayHi = require('./5-utils');
const data = require('./6-alternative_syntax');
require('./7-minde-gernade');

sayHi('Nour');
sayHi(names.john);
sayHi(names.peter);