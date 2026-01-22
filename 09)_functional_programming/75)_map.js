var arr=[1,2,3,4,5]
var sqr=arr.map(function(val){
    return val*val
})
console.log(sqr)

function arrMap(arr,cb){
    var result=[]
    for(var i=0;i<arr.length;i++){
        var tem=cb(arr[i])
        result.push(tem)
    }
    return result
}
var val=arrMap(arr,function(val){ return val*val})
console.log(val)