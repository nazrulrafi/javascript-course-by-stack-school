let p01=new Promise((resolve,reject)=>{
    setTimeout(resolve,3000,"One")
})
p01.then((v)=>console.log(v))
p01.catch((e)=>console.log(e))

function getIphone(ispassed){
    let p01=new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(ispassed){
                resolve("I have got an error")
            }else{
                reject(new Error("Father will give me a good beating"))
            }
        },3000)
    })
    return p01
}
getIphone(true)
    .then(res=>console.log(res))
    .catch(e=>console.log(e))  