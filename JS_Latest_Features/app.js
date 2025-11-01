const firstName = data && data.user && data.user.firsName;

// Optional Chaning eg:

const name = data?.user?.firsName;




// Nullish Collesion

/**
 * I will be Unknown only when the value is null/undefined, not when 0, '', false etc.
 */

const age = data?.user.age ?? 'Unknown';

Dummy

// Numeric Saperator

const num = 8_00_00_000; // 80000000



// Array.at()

const arr = [1, 2, 4, 6, 70];

console.log(arr[-1]); // undefined

console.log(arr.at(-1)); // 70



// Logical OR Assignment ||=

let todo = { preority: '', task: 'Finish Editing course' };

todo?.preority ||= 'Medium';

// similear to this

todo?.preority || (todo.preority = 'Medium');



// Logical AND Assignment &&=

let number = 40;

number &&= 50; // 50

console.log(number);

let noNumber = 0;

noNumber &&= 10; // 0

console.log(number);
console.log(noNumber);


Array.from('abcd'); // ['a', 'b', 'c', 'd']

Array.from('abcd', x => x.toLocaleUpperCase()); // ['A', 'B', 'C', 'D']

Array.from({length: 100}, (el, index) => index); // [1, 2, 3, 4, ....100];




