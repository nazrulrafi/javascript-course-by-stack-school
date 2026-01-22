function add(a,b){
    return a+b;
}

function manipulate(a,b,func){
    var c=a+b//9
    var d=a-b//-1
    var e=func(a,b)
    return function(){
        return c*d*e
    };
}
var mul=manipulate(4,5,add)
console.log(mul())