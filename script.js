
// Greeting Functionality

document.getElementById("greetBtn")
.addEventListener("click", function() {

    let name = document.getElementById("username").value.trim();

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    document.getElementById("greeting").innerText =
    "Hello, " + name;

});


// Box Color Functionality

let boxes = document.querySelectorAll(".box");

boxes.forEach(function(box) {

    box.addEventListener("click", function() {

        let color = box.getAttribute("data-color");

        box.style.backgroundColor = color;

    });

});
