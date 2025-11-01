
/**
 * Refet the asset images for better understanding.
 */
const person = {
    name: 'Aslam',
    sings: function () {
        // Here this is refer to the object itself
        return `${this.name} LA LA LA !!!`;
    }
}


class Person {
    name = 'Aslam';
    sing() {
        // Here this is refer to the class itself
        return `${this.name} LA LA LA !!!`;
    }
}

function whatIsThis() {
    // Here this is refer to the window object
    console.log('This is:', this);
}

const obj = {
    name: 'Aslam',
    age: 29,
    printWIT: whatIsThis
}



