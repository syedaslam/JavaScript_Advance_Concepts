// Setters and Getters

class Circle {
  constructor(radius) {
    this._radius = radius;
  }

  set radius(value) {
    this._radius = value;
  }

  get radius() {
    return this._radius;
  }
}

class User {
  constructor(fName, lName) {
    this.firstName = fName;
    this.lastName = lName;
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  set fullName(name) {
    const [firstName, lastName] = name.split(' ');
    this.firstName = firstName;
    this.lastName = lastName;
  }

}