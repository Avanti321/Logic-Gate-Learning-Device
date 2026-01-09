let A = 0;
let B = 1;


function toggleA(){
    A = A === 0 ? 1:0;
    document.getElementById("a").innerText=A;
    calculate();
}

function toggleB(){
    B = B === 0 ? 1:0;
    document.getElementById("b").innerText=B;
    calculate();
}

function calculate(){
    let gate = document.getElementById("gate").value;
    let result = 0;



    if(gate === "NOT"){
        result = A === 0 ? 1:0;
    }
    else if(gate === "AND"){
        result = A & B;
    }
    else if(gate === "NAND"){
        result = !(A & B) ? 1:0;
    }
    else if(gate === "NOR"){
        result = !(A | B) ? 1:0;
    }
    else if(gate === "OR"){
        result = A | B ;
    }
     else if(gate === "XOR"){
        result = A ^ B;
    }

    document.getElementById("out").innerText = result;


    const bulb = document.getElementById("bulb")
    if(result === 1){
        bulb.classList.add("bulb-on");
    }else{
        bulb.classList.remove("bulb-on");
    }
}

calculate();