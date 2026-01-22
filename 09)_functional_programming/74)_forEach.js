var arr=[10,20,30,40,50]
var sum=0
arr.forEach(function(val,ind,arr){
    sum+=val
})
console.log(sum)
function foreach(arr,cb){
    var result=[]
    for(var i=0;i<arr.length;i++){
        var temp=cb(arr[i])
        result.push(temp)
    }
    return result
}
var sum=0;
foreach(arr,function(val){
    sum+=val
})
console.log(sum)