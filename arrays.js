//arrays in js
let pnames = ["realme","samsung","vivo"];//literal syntax
let price = new Array(20000,30000,50000,40000);//obj syntax
console.log(pnames[0]);
for(let names of pnames){
    console.log (names);
}
//for each method
let names = pnames.forEach((values) =>{
    console.log(values);
});
//to add
//push()-last
//unshift()-first
//splice()-middle
pnames.push("oneplus");
console.log(pnames);
pnames.unshift("oppo");
console.log(pnames);
pnames.splice(2,0,"nokia","moto");
console.log(pnames);
//replace
pnames[2] ="iphone";
console.log(pnames);
//delete
//pop(),shift(),delete operater
pnames.pop();
console.log(pnames);
pnames.shift();
console.log(pnames);
//delete pnames[2];
console.log(pnames);
//to know length
console.log(pnames.length);

//to grt portion of array values slice
console.log(pnames.slice(2,4));
console.log(pnames.slice(-4,-2));

//sort 
console.log(pnames.sort());

//revers
console.log(price.sort());

//des order
console.log(price.reverse());

//array new method(es6+)
//reduce
let sum = price.reduce((total,values) =>{
    return(total+values);
});
console.log(sum);

//map
const offerprice = price.reduce((total,value) =>{
    return (value-5000);
});
console.log(offerprice);

//to concat array
//spread oprator
const pnames1 = ["iphone","nokia"];
console.log(pnames1.concat(pnames));

//spread operater
let pnames2 = [...pnames1,...pnames1];
console.log(pnames2);

