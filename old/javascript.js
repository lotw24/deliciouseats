console.log("i AM LOTW")
document.getElementById("id").innerHTML="I am lotw"
//alert("i am lotw")
document.write("i am lotw")

let lotw=2+2
console.log(lotw)
Lotw="boy"
console.log(Lotw)

a = 2*3   //* for multiplication
console.log(a)
a = 15/3    // /for division
a = 16**2    //** raise to power  */
b = "I am " + a + " years old"  //concatination
console.log(b)

a+= " now you know"
a= 10 % 3  //modulus
console.log(a)

ask = a>b
console.log(ask)   //boolean

my_array=[1 , 2, 3,"hi", 4]
console.log(my_array)  //array

//document.write(my_array)
// document.getElementById("array").innerHTML = my_array

ayo= `Ayo`  //bactik
console.log(ayo)

z = typeof(ask)  //type of variable
console.log(z)

//Functions
/*function my_func(a){
    b= a + 50
    return b
    console.log(10)
}*/
/*my_func = function(a){
    k=typeof(ask)
    return k
}*/
/*my_func = (name) => {   //arrow
    j= name + " is a boy"
    return j
}
alert(my_func(ayo))

//Loops
for(let i=1; i<=10;i++){
    console.log(i)
}*/

// let count=0;
// while(count<5){    //While
//     console.log(count);
//     count++;
// }
  

/*let x=0;
    do{
    console.log(x);   //Do while
    x++;
    }
        while(x < 5)*/


            //conditional statements
// alert(`What did you score in physics`)
score=9
if(score > 10){
    // console.log(score)
    document.getElementById("score").innerHTML = `it is greater than 10`
} else if(score==10){
    // console.log(`it is 10`)
    document.getElementById("score").innerHTML = `it is ${score}`
}else{
    // console.log(`wrong`)
    document.getElementById("score").innerHTML = `it is less than 10`

}

//switch
const day=`monday`;
switch(day){
    case  `monday`: console.log(`start of the week`);
    break;
    case `friday`:console.log(`almost weekend`);
    break;
    default:console.log(`just another day`);
}