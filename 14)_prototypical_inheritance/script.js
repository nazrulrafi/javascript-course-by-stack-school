function Shape(color){
    this.color=color
}
Shape.prototype.common=function(){
    console.log("This is common function")
}

Square.prototype=Object.create(Shape.prototype)
Square.prototype.constructor=Square

function Square(width,color){
    Shape.call(this,color)
    this.width=width
    this.draw=function(){
        console.log("The width of quare is "+this.width)
    }
}
Square.prototype.getArea=function(){
        console.log("This is get area function")
}

var s01=new Square(50,"green")