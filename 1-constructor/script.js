// Constructor function to create Pencil objects
// (Ye ek blueprint hai jisse hum multiple pencil objects bana sakte hain)


function CreatePencil(name,color,price,company){
    this.name = name;
    this.color = color ;
    this.price = price ;
    this.company = company;

    // Method (function inside object)
    // Ye function pencil se likhne ka kaam simulate karta hai

    this.write = function(text){
       let h1 = document.createElement("h1");
        h1.textContent = text ;
        h1.style.color = color ;
        document.body.appendChild(h1)
    }
}

let pencil1 = new CreatePencil("natraj","red",5,"natrajan private limited)");
let pencil2 = new CreatePencil("doms","gram",10,"doms private limited)");
let pencil3 = new CreatePencil("hind","green",15,"hindustan private limited)");



// Explanation : 
// CreatePencil is a constructor function used to create multiple pencil objects.
// this refers to the current object being created.
// Each object has properties like name, color, price, company.
// write() method creates an <h1> element and displays text in the pencil’s color.
// new keyword is used to create new objects.