var arr=[3,6,9,12,15]
var val=arr.map(function(val){
    return (0+(val%2==0))
})
console.log(val)

var val=arr.filter(function(val){
    return val%2==0
})
console.log(val)

//Implementa of filter function
function arrFilter(arr,cb){
    var result=[]
    for(var i=0;i<arr.length;i++){
        if(cb(arr[i])){
            result.push(arr[i])
        }
    }
    return result;
}
var result=arrFilter(arr,function(val){
    return val%2==0
})
console.log(result)