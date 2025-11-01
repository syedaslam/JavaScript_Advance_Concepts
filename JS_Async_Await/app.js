/**
 * Async
 *
 *  - can declare any function in javascript as async
 *  - async function always return promises!
 *  - In async function, you write code that looks synchronous
 *      - But it doesn't block javascript
 *
 *             Await
 *
 *  - In side async function , we can write await
 *  - await pauses execution
 *  - Can wait any Promise (eg: any other async function!)
 *  - await wait Promise to resolve & evaluates to its resolved value
 *  - It then resumes the execution
 *  -
 */

const BASE_URL = "https://pokeapi.co/api/v2/pokemon";
const url = `${BASE_URL}/1`;

async function getUserPokiman() {
  try {
    const res1 = await fetch(`${BASE_URL}/1`);
    console.log(res1);

    const res2 = await fetch(`${BASE_URL}/2`);
    console.log(res2);

    const res3 = await fetch(`${BASE_URL}/3`);
    console.log(res3);

    const res4 = await fetch(`${BASE_URL}/4`);
    console.log(res4);
  } catch (error) {
    console.log(error);
  }
}

/**
 *                Promiss.all
 *
 *  - Promise.all accepts an array of promises and return a new promise
 *  - New Promise will resolve when every promise in array resolved, and will be rejected if any
 *    promise is rejected
 *
 */

const listOfFetches = [
  fetch(`${BASE_URL}/1`),
  fetch(`${BASE_URL}/2`),
  fetch(`${BASE_URL}/3`),
  fetch(`${BASE_URL}/4`),
  fetch(`${BASE_URL}/5`),
];

Promise.all(listOfFetches)
  .then((results) => {
    console.log(results);
  })
  .catch((error) => {
    console.log(error);
  });

async function getAllPockmons() {
  try {
    const results = await Promise.all(listOfFetches);
    console.log(results);
  } catch (error) {
    console.log(error);
  }
}
