let pet1 ={
    name: "Trixie",
    age: "1 year",
    gender: "Female",
    service: "Fur trimming",
    breed: "Maltipoo"
};

let pet2 ={
    name: "Chico",
    age: "3 years",
    gender: "Male",
    service: "Nail clipping",
    breed: "Chihuahua"
};

let pet3 ={
    name: "Luna",
    age: "10 years",
    gender: "Female",
    service: "Spa treatment",
    breed: "Pitbull"
};

// constructor
function Pet(name, age, gender, service, breed) {
    this.name = name;
    this.age = age;
    this.gender = gender;
    this.service = service;
    this.breed = breed;
}

let pet4 = new Pet("Rex", 2, "Male", "Ear cleaning", "Pug");
let pet5 = new Pet("Kovu", 5, "Male", "Grooming", "Frenchie");
let pet6 = new Pet("Daisy", 7, "Female", "Spa Treatment", "Shitzu");


//let petsList = [pet1, pet2, pet3, pet4, pet5, pet6];


function displayPets(){
    console.log("Testing displayPets function")
    let ol = document.getElementById("petList")

    for(let i = 0; i < petsList.length; i++){
        let li = document.createElement("li")
        li.textContent = petsList[i].name
        ol.appendChild(li)
    }
}

displayPets()






function displayRow() {
    // Use the information - Create the row on the table
    const row = document.createElement("tr");

    // Define the content of the row
    row.innerHTML = `
        <td>${newPet.name}</td>
        <td>${newPet.age}</td>
        <td>${newPet.gender}</td>
        <td>${newPet.service}</td>
        <td>${newPet.breed}</td>
        <td> <button class="btn btn-danger">Delete</button> </td>
    `;

    return row;
}


