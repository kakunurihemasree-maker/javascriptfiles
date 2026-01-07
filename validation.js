function validateform(){
    let name = document.getElementById("user").value;
    let password = document.getElementById("pass").value;
    //validatio logic
    if(name === ""){
        alert("please enter your name");
        return false;
    }
}