// ALL COURSE CODE

const amount = 9
if (amount < 10) {
    console.log('small number');
}
else {
    console.log('large number');
}

console.log(`hey its my first node app!`);

// GLOBALS  - NO WINDOW !!!

// __dirname - path to current directory
// __filename - file name
// require - function to use modules (COMMONJS)
// module - info about current module (file)
// process - info about env where the program is being executed

console.log(__dirname);
setInterval(() => {
    console.log('hello world!');
}, 1000);