// Callbacks
// A callback is a function that passesd an another function, for it to call.


/**
 * Functional Programming Patterns
 */

const arr = [1, 2, 3, 4, 5, 6];

const res = arr.filter(num => num % 2 == 0);

console.log(res);

/**
 * Event-Driven Programming
 */

const btn = document.getElementById('clickMe');

function sayHello() {
    alert('Say Hello');
}

btn.addEventListener('click', sayHello);


// Async Code / API Calls

const userApi =  makeRequest('/api/user/1', function () {
    // data.user.email
})

/**
 * Callbacks will always be usefull
 * 
 * First two cases
 * 
 * Functional Programming
 * Event-Driven Programming
 */


// Callback hell / Pyramid of doom 

var response = ajax.get('/page1', function() {
    ajax.get('/page2', function() {
        ajax.get('/page3', function() {
            ajax.get('/page4', function() {
                //
            })
        })
    })
})