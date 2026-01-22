import '../styles/index.scss'

import { sum, sub  } from './math'
let obj={
    name:"jannatul Mawa",
    print:function(){
        setTimeout(()=>{
            console.log("This is "+this.name)
        },1000)
    }
}
//obj.print()
let destruct={
    name:"Jannatul Mawa",
    email:"mawa@gmail.com",
    address:{
        city:"Dhaka",
        country:"Bangladesh"
    }
}

let {name,email,address:{city,country}}=destruct
//console.log(name,email,country)

let obj01={
    a:10,
    b:20,
    c:30,
    d:40,
    e:50
}
let arr=Object.entries(obj01)
let val=Object.values(obj01)
console.log(val)