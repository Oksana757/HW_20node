
class Animal {
  name: string;
  species: string;

  constructor(name: string, species: string) {
    this.name = name;
    this.species = species;
  }

  sound(): void {
    console.log("The animal makes a sound");
  }
}

class Dog extends Animal {
  breed: string;

  constructor(name: string, species: string, breed: string) {
   
    super(name, species); 
    this.breed = breed;
  }


  sound(): void {
    console.log("The dog barks");
  }
}


class Library {
 
  static totalBooks: number = 0;
  
  bookTitle: string;

  constructor(title: string) {
    this.bookTitle = title;
  }

  addBook(): void {
    Library.totalBooks++; 
    console.log(`Книга "${this.bookTitle}" добавлена в библиотеку.`);
  }
}



class Vehicle {
  make: string;
  model: string;

  constructor(make: string, model: string) {
    this.make = make;
    this.model = model;
  }
}

class Motorcycle extends Vehicle {
  type: string;

  constructor(make: string, model: string, type: string) {
   
    super(make, model); 
    this.type = type;
  }

  printInfo(): void {
    console.log(`Мотоцикл: ${this.make} ${this.model}, Тип: ${this.type}`);
  }
}



const genericAnimal = new Animal("Неизвестный", "Млекопитающее");
genericAnimal.sound(); 

const myDog = new Dog("Шарик", "Собака", "Немецкая овчарка");
console.log(`Кличка: ${myDog.name}, Порода: ${myDog.breed}`);
myDog.sound(); 



console.log(`Начальное количество книг: ${Library.totalBooks}`); 

const book1 = new Library("Изучаем TypeScript");
const book2 = new Library("Чистый код");
const book3 = new Library("Паттерны проектирования");

book1.addBook();
book2.addBook();
book3.addBook();


console.log(`Общее количество книг в сети библиотек: ${Library.totalBooks}`); // 3



const myBike = new Motorcycle("Yamaha", "YZF-R6", "Спортбайк");

myBike.printInfo(); 