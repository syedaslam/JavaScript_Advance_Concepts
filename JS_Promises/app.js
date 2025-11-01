/**
 *                  Promises
 *
 * Promises in javascripts are Objects
 * A Promise can be one of three states
 *      - Pending: It doesn't yet have a value
 *      - Resolved: It has successfully optained a value
 *      - Rejected: It failed to optained a value
 */

const BASE_URL = "https://pokeapi.co/api/v2/pokemon";
const url = `${BASE_URL}/1`;


function wait() {
    const p = new Promise(function(resolve, reject) {
        resolve('Hello Promise')
    })
    return p;
};


wait.then(res => {
    console.log(res);
}).error(err => {
    console.log(err);
})

fetch(url)
  .then(function (data) {
    console.log(data);
  })
  .catch(function (error) {
    console.log(error);
  });

// Multi api call

fetch(`${BASE_URL}/1`)
  .then((res1) => {
    fetch(`${BASE_URL}/2`)
      .then((res2) => {
        fetch(`${BASE_URL}/3`)
          .then((res3) => {
            console.log(res1, res2, res3);
          })
          .catch(function (error) {
            console.log(error);
          });
      })
      .catch(function (error) {
        console.log(error);
      });
  })
  .catch(function (error) {
    console.log(error);
  });


// Promise Chaining to Flattern Code


fetch(`${BASE_URL}/1`).then(res1 => {
    return fetch(`${BASE_URL}/2`);
}).then(res2 => {
    return fetch(`${BASE_URL}/3`);
}).then(res3 => {
    console.log(res3);
}).then(res4 => {
    console.log(res4);
}).catch(error => {
    // You don't need to have a catch method to all of the fetch methos because if any one of the 
    // Promise fails it fails all the Promises after that.
    console.log(error);
})

// Promise.all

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

/** 
 * Promise.allSettled
 * 
 *   - Promise.allSettle accepts the array of promises and returns new array
 *   - The Promise resolves after all of the given promises or either Fullfilled or Rejected, 
 *     with an array of objects that each describes the outcome of each promise.
 */


/**
 * Promise.race
 * 
 *   - Promise.race accepts the array of promises and returns new array
 *   - This new promise will resolve or reject as soon as one promise in the array resoves or reject.
 * 
 */