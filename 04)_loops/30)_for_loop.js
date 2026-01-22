function summ(){
    var sum=0
    for(i=0;i<arguments.length;i++){
        sum+=arguments[i]
    }
    return sum
}
console.log(summ(1,2,3,4,5))