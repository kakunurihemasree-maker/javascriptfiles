const randomgen = new Promise((resolve, reject) => {
    const ramdomnum = Math.floor(Math.random())*10;
    if(ramdomnum > 4){
        resolve("positive");
    }
    else{
        reject("negative");
    }  
});
randomgen.then((result) =>{
    console.log(result);

}).catch((result) =>{
    console.log(result);
});