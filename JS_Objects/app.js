// Fnctions

function getArea(a, b) {
  return (a + b) / 2;
}

function getHypotenuse(a, b) {
  return Math.sqrt(a ** 2 + b ** 2);
}

getArea(10, 20);
getHypotenuse(12, 9);

// Objects

const myTri = {
  a: 10,
  b: 10,
  getArea: function () {
    return (this.a + this.b) / 2;
  },
  getHypotenuse: function () {
    return Math.sqrt(this.a ** 2 + this.b ** 2);
  },
};

myTri.getArea();
myTri.getHypotenuse();

// Classes

class Triangle {
  getArea() {
    return (this.a + this.b) / 2;
  }
  getHypotenuse() {
    return Math.sqrt(this.a ** 2 + this.b ** 2);
  }
}

const firstTri = new Triangle();

firstTri.a = 10;
firstTri.b = 20;

firstTri.getArea();
firstTri.getHypotenuse();

// Class with Constructor

class AnotherTriangle {
  constructor(sideA, sideB) {
    this.a = sideA;
    this.b = sideB;
  }

  getArea() {
    return (this.a + this.b) / 2;
  }
  getHypotenuse() {
    return Math.sqrt(this.a ** 2 + this.b ** 2);
  }
}


const tri1 = new AnotherTriangle(10, 23);
const area = tri1.getArea();
console.log(area);


// Shy Triangle

/**
 * Shy Triangle is extends Another Triangle, all the methods and properties of the Another triangle 
 * will be available to Shy Triangle
 */
class ShyTriangle extends AnotherTriangle {

  sayHello() {
    console.log('Hello Shy Triangle');
  }

}

// Color Triangle

/**
 * As Color Triangle is extends Another Triangle and the Another triangle has the constructore parameters
 * that can be passed as using the super() method as shown in the below example.
 */
class ColorTriangle extends AnotherTriangle {
  constructor(a, b, color) {
    super(a, b);
    this.color = color;
  }
}

