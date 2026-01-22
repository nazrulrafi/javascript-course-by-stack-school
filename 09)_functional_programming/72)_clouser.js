function y(){
    var val=155
    return function (){
        console.log(val)
    }
}
var val=y()
console.dir(val)