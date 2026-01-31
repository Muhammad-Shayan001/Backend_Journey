// let a = 10

// let b = 20
// console.log(a+b)
// //? ======================================> on browser
// console.log(this);
// console.log(window);
// target global object (window) through above two statements;
// but below statements will not work in browser
// console.log(global);
// //? ======================================> on node
// console.log(global);
// target global object (window) through above statement on node;
// but below statements will not work in node
// console.log(this);
// console.log(window);
// //? ======================================> on browser
// console.log(this === window); // true
// // ======================================> on node
// console.log(this === global); // true
// //? =========================================> on browser and node
// console.log(globalThis);
// target global object (window) through above statement on browser and node both;

//? ======NEED OF WINDOWTHIS========

//!  because many libraries alredy define global as a variable so windowThis is needed
//? <==============================================+++==================================================>
console.log(this); // on browser
console.log(global) // on node

console.log(globalThis); // on both browser and node
console.log(this === globalThis); // true
console.log(this === window); // true on browser
console.log(this === global); // true on node


