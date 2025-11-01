// function wait() {
//   return new Promise(function (resolve, reject) {
//     resolve("Hello Promise");
//   });
// }

// wait()
//   .then((res) => {
//     console.log(res);
//   }).catch(err => {
//     console.log(err);
//   })

// const fs = require("fs");

// fs.readFile("./index.html", "utf8", (err, data) => {
//   return new Promise((resolve, reject) => {
//     if (err) {
//       reject(err);
//     } else {
//       resolve(data);
//     }
//   });
// });

// function getMyFile(fileName) {
//   return new Promise((resolve, reject) => {
//     fs.readFile(fileName, "utf8", (err, file) => {
//       if (err) {
//         reject(err);
//       } else {
//         resolve(file);
//       }
//     });
//   });
// }

// async function readMyFile() {
//   try {
//     const file1 = await getMyFile("./index.html");
//     console.log(file1);
//     const file2 = await getMyFile("../index.html");
//     console.log(file2);
//   } catch (error) {
//     console.log(error);
//   }
// }

// getMyFile("./index.html")
//   .then((data) => {
//     console.log(data);
//     return getMyFile("../index.html");
//   })
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

function sums(num) {
  let total = num;
  return function inner(nums) {
    if (nums) {
      total += nums;
      return inner;
    } else {
      return total;
    }
  };
}

// sum(1)(2)(3)(4);

const composit = (...funs) => {
  return (data) => {
    return funs.reduceRight((acc, funct) => funct(acc), data);
  };
}

const lowerCase = (str) => {
  return str.toLowerCase();
}

const splitWords = (str) => {
  return str.split(" ");
}

const joinWords = (str) => {
  return str.join("-");
}

const result = composit(joinWords, splitWords, lowerCase);
const finalStr = result("Hello My Dear 54");
console.log(finalStr);

