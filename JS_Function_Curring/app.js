// function curry(fn) {
//   return function curried(...args1) {
//     if (args1.length >= fn.length) {
//       return fn.apply(this, args1);
//     } else {
//       return function(...args2) {
//         return curried.apply(this, args1.concat(args2));
//       }
//     }
//   }
// }

// const add3 = (a, b, c) => {
//   return a + b + c;
// }

// const res = curry(add3);

// console.log(res(1)(1)(5));


const curry = (fn) => {
  console.log('Fn: ', fn.length);
  return curried = (...args1) => {
    if (args1.length >= fn.length) {
      console.log('args1: ', args1.length);
      return fn.apply(this, args1);
    } else {
      return (...args2) => {
        console.log('args2: ', args2.length);
        return curried.apply(this, args1.concat(args2));
      }
    }
  }
}

const add3 = (a, b, c) => {
  return a + b + c;
}

const res = curry(add3);

console.log(res(1, 2, 3));