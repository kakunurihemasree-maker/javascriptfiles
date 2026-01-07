//callback with annonymous function
let prices = [20000,50000,30000,40000];
const newprices = prices.map((val) => {
    return val-5000;
});
console.log(newprices);
  //callback with named function
  function sample(){
  console.log("hii");
  }
  function demo(callback){
    return callback();
  }
  demo(sample);