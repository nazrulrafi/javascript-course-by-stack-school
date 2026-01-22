var point={
    a:10,
    b:20
}

function printPoint(point){
    point.a=100
    point.b=200

    console.log(point)
}

printPoint(point)
console.log(point)