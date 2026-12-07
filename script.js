
const count = document.getElementById("count");
const increment = document.getElementById("increment");
const decrement = document.getElementById("decrement");
const clear = document.getElementById("clear");
const error = document.getElementById("error");

let value = 0;

clear.style.display = "none";

increment.addEventListener("click", function() {

    value++;

    count.innerText = value;

    error.innerText = "";

    clear.style.display = "inline-block";

});

decrement.addEventListener("click", function() {

    if (value > 0) {

        value--;

        count.innerText = value;

        error.innerText = "";

        if (value === 0) {
            clear.style.display = "none";
        }

    } else {

        error.innerText = "Error : Cannot go below 0";

    }

});


clear.addEventListener("click", function() {

    value = 0;

    count.innerText = value;

    error.innerText = "";

    clear.style.display = "none";  

    

});
