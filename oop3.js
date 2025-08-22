class parent{
    displayBike(){
        console.log("this is Duke!!");
        
    }
}
class child extends parent{

}
const bike=new child()
bike.displayBike()

const glanza={
    manufacturer:"Toyota",
    price:"14L",
    model:"hath-back"
}
const baleno={
    manufacturer:"Suzuki",
    price:"13L",

}
baleno.__proto__=glanza

console.log(`model of baleno =${baleno.model}`);
