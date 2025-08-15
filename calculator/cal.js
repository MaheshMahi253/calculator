const name="";
const display=document.getElementById("display")
function del(){
   display.value=display.value.slice(0,-1);

}
const operators="+-*/";

function todisplay(input){
    const last=display.value.slice(-1);
   if(operators.indexOf(input)!==-1&&operators.indexOf(last)!==-1){
 return;}
   display.value+=input;
}
function cleardisplay(){
   display.value="";
}
function calculate(){
   try{
   display.value=eval(display.value)
}
catch(error){
   display.value="error";
   
}

}