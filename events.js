//event logic 
let betvalue = document. getElementid("demo");
let infovalue = document. getElementid("info");
let uname = document. getElementid("firstname");
let uvalue = document. getElementid("sam");
function first(){
    alert("hi");}
function second(){
    alert("hello");}
const overlogic = () => {
    infovalue.style.color = "red";
}    
const outlogic = () => {
    infovalue.style.color = "blue";
}
const unamevalue =() =>{
    let namevalue = uname.value;
    uvalue.textContent = name;
}
//betvalue.onclick = first;
//betvalue.onclick = second;
//about add eventlistener method
betvalue.addEventListener("click", first);
betvalue.addEventListener("click", second);
infovalue.addEventListener("mouseover", overlogic);
infovalue.addEventListener("mouseout", outlogic);
uname.addEventListener("input", unamevalue);