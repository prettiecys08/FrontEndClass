// ARRAY EXERCISE
let people = ["Greg", "Mary", "Devon", "James"];

for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
}

people.forEach(function(person) {
  console.log(person);
});


people.shift(); 
console.log(people);

people.pop(); 
console.log(people);

people.unshift("Matt");
console.log(people);

people.push("Praysi"); 
console.log(people);


for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
  if (people[i] === "Mary") {
    break; 
  }
}

let copyPeople = people.slice(2); 
console.log(copyPeople);

people = ["Greg", "Mary", "Devon", "James"];
people.splice(2, 1, "Elizabeth", "Artie"); 
console.log(people);

people.shift(); 
people.unshift("Matt"); 
people.pop(); 
people.push("Praysi"); 
console.log(people);

let withBob = people.concat("Bob");
console.log(withBob);

