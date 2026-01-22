var arr=[
    {name:"a",age:20},
    {name:"b",age:22},
    {name:"c",age:18},
    {name:"d",age:15},
    {name:"e",age:25},
];
arr.sort(function(a,b){
    if(a.age > b.age){
        return 1;
    }else if(a.age < b.age){
        return -1;
    }else{
        return 1;
    }
})
console.log(arr)