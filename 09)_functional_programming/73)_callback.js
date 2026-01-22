function sample(a,b,cb){
    var c=a+b
    var d=a-b
    var e=cb(c,d)
    return e;
}
var x=sample(10,12,function(a,b){return a*b})
console.log(x)