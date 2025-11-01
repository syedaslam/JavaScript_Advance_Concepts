// Static Property and Methods in class

/**
 🔹 Why use static?
 
    1. Utility / Helper methods

    When you want a method that does not depend on instance data.
    Example:

 */

class DateUtil {
  static now() {
    return new Date().toISOString();
  }
}

console.log(DateUtil.now()); // 2025-10-04T...

/**
  2. Constants

    You can define values that are related to the class but don’t change per instance. 
 */

class Circle {
  static PI = 3.14159;
  constructor(radius) {
    this.radius = radius;
  }

  area() {
    return Circle.PI * this.radius * this.radius;
  }
}

console.log(Circle.PI); // 3.14159

/**
  3. Factory methods (create objects in a controlled way)

    Static methods can return instances of the class in different ways.
 */

class User {
  constructor(name) {
    this.name = name;
  }

  static fromJSON(json) {
    const data = JSON.parse(json);
    return new User(data.name);
  }
}

const u = User.fromJSON('{"name":"Syed"}');
console.log(u.name); // Syed

/**
  4. Caching / Shared State

    Static properties can hold data shared across all instances.
*/

class Counter {
  static count = 0;

  constructor() {
    Counter.count++;
  }
}

new Counter();
new Counter();
console.log(Counter.count); // 2

/**
 * The Static property or Methods of a class can't be accessible by the class instencation but can be accessable
 * using class name eg: Cat.meow
 */
class Cat {
  constructor(name, bread) {
    this.name = name;
    this.bread = bread;
  }

  static meow() {
    // this.bread can't be accessable in the static method, because this is the class itself
    return `${this.bread} MEOW MEOW MEOW!!!`;
  }

  static species = "felsi catus";
}

const myCat = new Cat("Sofee", "fold");

myCat.name;
myCat.bread;

// myCat.meow(); can't be accessable due to static method
// myCat.species; also can't accessable due to static property

// But how to access

Cat.species;
Cat.meow();
