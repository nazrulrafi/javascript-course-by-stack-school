// //Factory Pattern
// var createRect=function(height,width){
//     return{
//         width:width,
//         height:height,
//         draw:function(){
//             console.log("I am rectangular.")
//             this.printPRoperties()
//         },
//         printPRoperties:function(){
//             console.log("My width is "+this.width+" and height is "+this.height)
//         }
//     }
// }

// var rect01=createRect(250,350)
// rect01.draw()

// var rect02=createRect(560,870)
// rect02.draw()

// //Constructor Patter
// var Rectangle=function(width,height){
//     this.width=width
//     this.height=height
//     this.draw=function(){
//         console.log("I am rectangular.")
//         this.printProperties()
//     },
//     this.printProperties=function(){
//         console.log("My width is "+this.width+" and height is "+this.height)
//     }
// }

// var rect03=new Rectangle(525,636)
// rect03.draw()


// var Rect=new Function("width","height",`this.width=width
// this.height=height
//     this.draw=function(){
//         console.log("I am rectangular.")
//         this.printProperties()
//     },
//     this.printProperties=function(){
//         console.log("My width is "+this.width+" and height is "+this.height)
// }`);
// var rect01=new Rect(120,150);
// console.log(rect01)

// function test(c,d){
//     console.log(this)
//     console.log(this.a+this.b+c+d)
// }

// var binds=test.bind({a:20,b:30})
// binds(50,80)
// var n=15
// function test(n){
//     n=50;
//     console.log(n)
// }
// test()
// console.log(n)

// var obj={
//     a:10,
//     b:20
// }

// function myFunc(obj){
//     obj.a=100,
//     obj.b=200,
//     console.log(obj)
// }
// myFunc(obj);
// console.log(obj)


// var Rectangle=function(width,height){
//     var position={
//         name:"Nazrul Rafi",
//         profession:"Web Developer"
//     }
//     this.width=width
//     this.height=height
//     this.draw=function(){
//         console.log("I am rectangular.")
//         printProperties()
//     }
//     var printProperties=function(){
//         console.log("My width is "+this.width+" and height is "+this.height)
//     }.bind(this)

//     Object.defineProperty(this,"getPositions",{
//         get:function(){
//             return position
//         },
//         set:function(val){
//             position=val
//         }
//     })
// }

// var rect=new Rectangle(50,60)
// rect.draw()
// rect.getPositions={
//     name:"Jannatul Mawa",
//     profession:"Sales Executive"
// }
// console.log(rect.getPositions)


var CreateRect=function(width,height){
    this.width=width
    this.height=height
    this.draw=function(){
        console.log("My total value is "+(this.height+this.width))
    }
    this.getThis=function(){
        console.log(this)
    }

}
var rect=new CreateRect(50,60)

var testing={
width:50,
height:30,
getPrint:rect.draw
}
testing.getPrint()