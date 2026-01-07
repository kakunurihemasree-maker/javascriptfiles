const personinfo = ()=>{
    setTimeout(()=>{
        console.log("info");
        let pid = [101,102,103,104];
        console.log(pid);
        setTimeout(()=>{
            const data = {
                name :"hema",
                qualification :"btech"
            }
            console.log(`name is ${data.name} qualification  ${data.qualification}id is${pid}`);
        },2000,pid[1]);
    },2000);

}
personinfo(); 