let input = document.querySelector("input");
let finalResult = document.querySelector(".result");

function calc() {
    let inch = +input.value;
    
    if(inch == "") {
        alert("Plese enter a value");
    }else {
        let meter = inch * 0.0254;
        finalResult.innerText = meter;
    }
}