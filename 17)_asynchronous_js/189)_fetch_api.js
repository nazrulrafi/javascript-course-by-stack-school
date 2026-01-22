const BASE_URL="https://jsonplaceholder.typicode.com";

fetch(`${BASE_URL}/users/1`)
.then(res=>res.json())
.then(data=>{
    console.log(data)
    return Promise.resolve("This is nazrul rafi")
})
.then(r=>console.log(r))
.catch(e=>console.log(e))


//Our Own Fetch Api 
const BASE_URL="https://jsonplaceholder.typicode.com";

function getRequest(url){
    let p01=new Promise((resolve,reject)=>{
        const xhr=new XMLHttpRequest()
        xhr.open("get",url)
        xhr.onreadystatechange=function(e){
            if(xhr.readyState==4){
                if(xhr.status==200){
                    let response=JSON.parse(xhr.response)
                    resolve(response)
                }else{
                    reject(new Error("Error Occoured"))
                }
            }
        }
        xhr.send()
    })
    return p01
}
let res=getRequest(`${BASE_URL}/users/10`)
res.then((r)=>console.log(r))