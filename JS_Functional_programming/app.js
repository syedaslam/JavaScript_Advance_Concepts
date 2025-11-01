//  Imperative Programming

let sum = 0;

for (let i = 0; i <= 5; i++) {
  sum += i;
}

// Functional programming

const res = [1, 2, 3, 4, 5].reduce((acc, val) => acc + val, 0);

console.log(sum);
console.log(res);

function multi(a, b) {
  return a * b;
}

const triple = multi.bind(null, 2);


