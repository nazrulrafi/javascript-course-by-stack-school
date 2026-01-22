function myPromise(){
    return Promise.resolve("Test Value")
}
console.log(myPromise())

//Async function
async function myPromise(){
    return "This is testing purpose"
 }
 myPromise().then(v=>console.log(v))

 //Async function with resolve
 let p01=new Promise((resolve)=>{
    setTimeout(resolve,5000,"I am a promise")
})

async function myAsyncFunc(){
    let v=await p01
    console.log("Testing")
}
myAsyncFunc()

// Fetch API
async function fetchData(){
    let res=await fetch("https://jsonplaceholder.typicode.com/users");
    let data=await res.json()
    let names=data.map(u=>u.name)
    console.log(names)
}
fetchData()

//Error handling Try and Catch 
async function fetchData(){
    try{
        let res=await fetch("https://jsonplaceholder.typicode.com/users");
        let data=await res.json()
        let names=data.map(u=>u.name)
        console.log(names)
    }catch(e){
        console.log(e.message)
    }
}
fetchData()

//multiple promise
let promises=[Promise.resolve(1),Promise.resolve(2),Promise.resolve(3)]
async function promiseAll(){
    let result=await Promise.all(promises)
    console.log(result)
}
promiseAll()