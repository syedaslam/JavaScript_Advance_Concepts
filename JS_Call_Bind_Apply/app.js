// Call method

const aslam = {
    name: 'Aslam',
    sing: function () {
        return `${this.name} LA LA LA !!!`;
    }
}

const vijaya = {
    name: 'Vijayalakshmi'
}

// let res = [aslam.sing(), aslam.sing.call(vijaya)];

// res.forEach(ele => {
//     console.log(ele);
// })

// Call vs Apply

const rinku = {
    name: 'Rinku',
    greet: function (greet) {
        return `${this.name} Says ${greet}`;
    }
}

const pinku = {
    name: 'Pinku'
}

const tinku = {
    name: 'Tinku'
}

const res2 = [rinku.greet('Hey'), rinku.greet.call(pinku, 'Hello'), rinku.greet.apply(this.tinku, ['Hi'])];

res2.forEach(ele => {
    console.log(ele);
})


const arr = [1, 4, 6, 32, 75, 23, 345, 8, 0];

// This will return a NaN
console.log(Math.max(arr)); // NaN

// This is one way of doing using spred operator
console.log(Math.max(...arr)); // 345

// The alternate way
console.log(Math.max.apply(null, arr)); // 345


// Bind

function applySalesTax(taxRate, price) {
    return price + price * taxRate;
}

const inTaxRate = applySalesTax.bind(null, 0.18);
const saTaxRate = applySalesTax.bind(null, 0);


console.log(inTaxRate(100)); // 118
console.log(saTaxRate(100)); // 100


// Real time example

class Counter {
    constructor(startWith = 0, incrementBy = 1) {
        this.count = startWith;
        this.incrementBy = incrementBy;
    }

    start() {
        setInterval(function () {
            console.log(this);
            this.count += this.incrementBy;
            console.log(this.count)
        }.bind(this), 1000)
    }
}

