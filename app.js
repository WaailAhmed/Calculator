var display = document.getElementById("display");
    var val;


function clearAll(){
    display.value = ""
}
function press(val){ 
      if (display.value === "Error!") {
        display.value = "";
    }
    display.value += val;
}

function del(){
    display.value = display.value.slice(0, -1)
}

function percentage(){
    var text = display.value;
    display.value = text / 100 + "%";

}

function calculate(){
    var text = display.value;
    var opt = "+-*/%."

if(text === ""){
    display.value = "";
    alert("Please add an number and operator")
    return
}else if(opt.includes(text[0]) || opt.includes(text[text.length -1])){
    display.value = "Error!";
    return
}

var errorFound = false;

for(var i=0; i < text.length -1; i++){
    if(opt.includes(text[i]) && opt.includes(text[i + 1])){
     errorFound = true;
     break;
    }
}

if(errorFound){
    display.value = "Error!";
}

else{
    
    if (display.value.length > 14){
    alert("You can not enter more than 15 characters");
    return;
} 
   else{ display.value = eval(text);
}
}
}






