function sum(){
    return 5+18;
}
function sub(){
    return 18-10;
}
// Storing function in a variable
var col=sum()

//Storing function in a array
var arr=[]
arr.push(sum)
arr.push(sub)
console.log(arr[1]())

//Storing function in an object
var obj={
    a:sum,
    b:sub,
    c:10
}
console.log(obj.a())