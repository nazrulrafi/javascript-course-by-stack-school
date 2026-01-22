const delay= s => new Promise((resolve)=>setTimeout(resolve,s*1000))

delay(1).then(()=>console.log("1 second time"))
delay(2).then(()=>console.log("2 second time"))
delay(3).then(()=>console.log("3 second time"))
delay(4).then(()=>console.log("4 second time"))
delay(5).then(()=>console.log("5 second time"))

//Direct Calling promise resolve and reject method
let p01=Promise.resolve("This promise is resolved")
p01.then((v)=>console.log(v))

let p02=Promise.reject("This promise is rejected")
p02.then((v)=>console.log(v))

//Promise.all
let p01=Promise.resolve("This is one")
let p02=Promise.resolve("This is two")
let p03=Promise.resolve("This is three")
let p04=Promise.resolve("This is four")

let promiseArr=[p01,p02,p03,p04]
Promise.all(promiseArr)
    .then(arr=>console.log(arr))