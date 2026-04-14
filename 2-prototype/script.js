// Constructor function (Blueprint for creating Pencil objects)

function CreatePencil (name,color,price,company){

       // 'this' current object ko refer karta hai
    // Har object ke liye properties set ho rahi hain

    this.name  = name ;
    this.color = color;
    this.price = price;
    this.company = company ; 
}
// Prototype method (shared by all objects)
// Ye function har object ke liye alag nahi banega (memory efficient)

CreatePencil.prototype.write = function(text){
    let h1 = document.createElement("h1");
    h1.textContent = text;
    h1.style.color = this.color;
    document.body.appendChild(h1)
}

// Ab hum alag-alag pencil objects bana rahe hain

let natrajPencil = new CreatePencil("natraj","red",5,"natrajan private limited")
let domsPencil = new CreatePencil("doms","gray",5,"doms private limited")
let hindPencil = new CreatePencil("hind","green",5,"hindustan private limited")


// 🧠 Short Easy Understanding (Revision ke liye)
// 🔹 Explanation : 
// CreatePencil is a constructor function used to create objects.
// Properties (name, color, etc.) are stored inside each object.
// write() is added using prototype, so it is shared by all objects.
// This saves memory because function is not duplicated.
// this.color ensures each object uses its own color.