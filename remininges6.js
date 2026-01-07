//es6+featurs
//how to define multy lines string
//with backtick
let des = 
`Vignan Lara Institute of Technology & Science is a reputed engineering college.
It focuses on quality education and practical learning.
The institute encourages innovation, discipline, and ethical values.
It helps students build strong careers and a bright future.`;
console.log(des);
//backtick
//strin interpolation
let firstname = "hema";
let lastname = "kakunuri";
console.log(`${firstname} ${lastname}`);
//array desstructuring
let pname =  ["real","lg","samsung"];
let[brand1,brand2,brand3] = pname;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//obj desstructuring
let  movieinfo = {
moviename : "bahubali",
director : "rajmouli",
producer : "shobu yarlagadda",
}
let {moviename,director,producer} = movieinfo;
console.log(moviename);
console.log(director);
console.log(producer);

