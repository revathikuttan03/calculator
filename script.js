

function btn(x){
     document.getElementById("display").innerHTML += x
}
function equal(){
    let value = document.getElementById("display").innerHTML
    let answer = eval(value)
    document.getElementById("display").innerHTML = answer;
}

function clear1(){
    console.log("clear")
    document.getElementById("display").innerHTML = "";
}
function back(){
    let value = document.getElementById("display").innerHTML
    document.getElementById("display").innerHTML = value.slice(0,value.length -1)
}
