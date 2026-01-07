//promises chaning
const cleaning = () => {
    return new Promise((resolve, reject) => {
        resolve("room is cleaned");
   });
}
const removegarbage = (message) => {
    return new Promise((resolve, reject) => {
        resolve(message + " garbage is removed");
    });
}
const winicecream = (message) => {
    return new Promise((resolve, reject) => {
        resolve(message + " mine icecream");
    });
}
/*cleaning().then((result) => {
    return removegarbage(result);
}).then((result) => {
    return winicecream(result);
}).then((result) => {
    console.log("finished " + result);
}).catch((error) => {
    console.log("error: " + error);
}); */
//execurt all promises at a time
promise.all([cleanroom(), removegarbage("stare:"), winicecream("start:")]).then((message) => {
console.log("all promises are done:");
});

