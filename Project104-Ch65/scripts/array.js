let names = ["Freysy", "Sergio", "Deja","Timothy"];

// Access the values -> position/index
names[2];
console.log(names[3]);

// Modify values
names[0] = "Aymen";
console.log(names);

// Add a value to the end of the array -> push
// 1. Call the array w/o position
// 2. Call the push method and
// 3. Provide the new value
names.push("Freysy");
console.log(names);

// Add a value to the beginning of the array -> unshift
names.unshift("Fernanda");
console.log(names);

// Remove the last item
// Ask Google: Javascript Array Remove Last Item
names.pop();
console.log(names);

// Remove the first item -> shift
names.shift();
console.log(names);

// Remove item from specific position -> splice
// splice(position, how many?)
names.splice(1,2);
console.log(names);

// Team exercise
let movies =["Mad Max: Fury Road", "The Meg", "The Meg 2", "The Expendables", "The A-Team"];
console.log(movies);

movies[0];
console.log(movies[0]);

movies[4];
console.log(movies[4]);

movies[2] = "Toy Story";
console.log(movies);

movies.unshift("Jurrasic World");
console.log(movies);

movies.push("Justice Leauge");
console.log(movies);

movies.pop();
console.log(movies);

console.log(movies);