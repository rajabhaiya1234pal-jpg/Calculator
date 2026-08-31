let btn = document.querySelectorAll("button");
let input = document.querySelector("#ram");
let string = "";
let arr = Array.from(btn);
arr.forEach((e) => {
    e.addEventListener("click", () => {
        if (e.innerHTML == "=") {
            string = eval(string);
            input.value = string;
        } 
        else if (e.innerHTML == "AC") {
            string = "";
            input.value = string;
        } 
        else if (e.innerHTML == "DEL") {
            string = string.slice(0, -1);
            input.value = string;
        }
        else {
            string += e.innerHTML;
            input.value = string;
        }
    });
});