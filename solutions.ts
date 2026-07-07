// Problem 1
const filterEvenNumbers = (arrOfNumbers: number[]): number[] => {
  return arrOfNumbers.filter((num: number): boolean => num % 2 === 0);
};

// Problem 2
let reversedString: string = "";
const reverseString = (inputString: string): string => {
  for (let i: number = inputString.length - 1; i >= 0; i--) {
    reversedString = reversedString + inputString[i];
  }
  return reversedString;
};

// Problem 3
type StringOrNumber = string | number;

const checkType = (input: StringOrNumber): string => {
  let inputType: string = "";
  if (typeof input === "string") {
    inputType = "String";
  } else if (typeof input === "number") {
    inputType = "Number";
  }
  return inputType;
};

// Problem 4
const getProperty = <T, X extends keyof T>(obj: T, key: X) => {
  return obj[key];
};

// Problem 5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (obj: Book): object => {
  return { ...obj, isRead: true };
};

// Problem 6
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// Problem 7
let finalArr: number[] = [];

const getIntersection = (
  arrOfNum1: number[],
  arrOfNum2: number[],
): number[] => {
  arrOfNum1.forEach((elemOfArr1: number) => {
    arrOfNum2.forEach((elemOfArr2: number) => {
      if (elemOfArr1 === elemOfArr2 && !finalArr.includes(elemOfArr1))
        finalArr.push(elemOfArr1);
    });
  });
  return finalArr;
};
