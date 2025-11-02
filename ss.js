let dark = document.getElementsByClassName("dark")[0];
let light = document.getElementsByClassName("light")[0];

dark.onclick = function() {
    document.body.style.backgroundColor = "black"; 
    dark.classList.add("hide");                  
    light.classList.remove("hide");               
}

light.onclick = function() {
    document.body.style.backgroundColor = "white"; 
    light.classList.add("hide");                   
    dark.classList.remove("hide");                 
}
