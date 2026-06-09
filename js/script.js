let knappar = document.querySelectorAll(".key");

document.addEventListener("keydown", function(event) {

    knappar.forEach(function(knapp) {

        if(knapp.innerText.toLowerCase() == event.key.toLowerCase()) {
            knapp.classList.add("pressed");
        }

    });

});

