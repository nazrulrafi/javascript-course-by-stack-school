//Prototypical Inheritance In javascript

// function Person(name){
//     this.name=name
// }
// var p01=new Person("Nazrul Rafi")
// console.log(p01)


//Property Descriptor

var person={
    name:"Nazrul Rafi",
    profession:"Web Developer"
}
//console.log(person)

// for(i in person){
//     console.log(i)
// }

//console.log(Object.keys(person))

// var descriptor=Object.getOwnPropertyDescriptor(person,"name")
// console.log(descriptor)

// let base01=Object.getPrototypeOf(person)
// let desccriptor=Object.getOwnPropertyDescriptor(base01,"toString")
// console.log(desccriptor)

// Object.defineProperty(person,"name",{
//     enumerable:false,
//     configurable:false,
//     writable:false
// })
// function printMethod(){
//     return "Hi.This is custom array method";
// }
// var person={
//     name: "Nazrul Rafi"
// }
// function Person(name){
//     this.name=name
// }
// var p01=Object.getPrototypeOf(person)
// Person.prototype.PI=3.01416
// var person01=new Person("Jannatul Mawa");
// var person02=new Person("Samia Samee");
// console.log(person01)
// console.log(person02)


// Array.prototype.myMethod=printMethod
// var arr=[10,20,30,40,50]
// console.log(arr.myMethod(){})


//Instance Member VS Prototype Member

// var Person=function(width,height){
//     this.width=width
//     this.height=height
  
// }
// Person.prototype={
//     draw:function(){
//         console.log("Total width is "+this.width+" and total height is "+this.height)
//     }
// }

// var person01=new Person(10,20)
// var person02=new Person(250,550)
// console.log(person01.hasOwnProperty("width"))
// console.log(Object.keys(person01))
// for(i in person01){
//     console.log(i)
// }


var person={
    name:"Jannatul mawa"
}

Object.defineProperty(person,"name",{
    enumerable:false,
    writable:false,
    configurable:false,
    metaInfo:"Samia Samee"
})

console.log(Object.getOwnPropertyDescriptor(person,"name"))