 //console.log(`hello,i like pizza`)
//alert(`hello ehhh`)

//let fullName="Haileiyesus Mulat";
//let age=20;
//let isStudent=true;
//document.getElementById("p1").textContent=`your full name is ${fullName}` ;
//document.getElementById("p2").textContent=`you are ${age} years old`  ;
//document.getElementById("p3").textContent=`enrolled: ${isStudent}`;


//username=window.prompt("what is your name");
//console.log(username)
const PI=3.14;
let radius;
let circumference;

document.getElementById("mysubmit").onclick = function() {
radius=document.getElementById("mytext").value ;
 radius=Number(radius);
 circumference=2 * PI *radius;
document.getElementById("myh3").textContent=`the circumference is ${circumference}cm` ;
}
const decreaseBtn=document.getElementById("decrease-btn");
const resetBtn=document.getElementById("reset-btn");
const increaseBtn=document.getElementById("increase-btn");
const countLable=document.getElementById("numB");

let counter=0;
increaseBtn.onclick=function(){
    counter++;
    countLable.textContent= counter ;
}
decreaseBtn.onclick=function(){
    counter--;
    countLable.textContent= counter ;
}
resetBtn.onclick=function(){
    counter=0;
    countLable.textContent= counter ;
}
const rollbtn=document.getElementById("rollBtn");
const mylable=document.getElementById("mylable");
const max=100;
const min=50;
let randomnum;

rollbtn.onclick=function(){
    randomnum=Math.floor((Math.random()*(max-min))+min);
    mylable.textContent=randomnum;
}
const Myage=document.getElementById("age");
const onSubmit=document.getElementById("agesubmit");
const ageLable=document.getElementById("ageLable");
let age;
onSubmit.onclick=function(){
    age=Myage.value;
    age=Number(age);
    if(age<0){
        ageLable.textContent="age can't be negative";
    }
    else if(age==0){
         ageLable.textContent="you are just born dude";
    }
     else if(age>101){
         ageLable.textContent="you are too old  you can't enter the site";
    }
     else if(age>=18){
         ageLable.textContent="you are old enough to enter the site";
    }
}
const checkbox=document.getElementById("myCheckBox");
const visabtn=document.getElementById("visa");
const masterbtn=document.getElementById("mastercard");
const paypalbtn=document.getElementById("paypal");
const submit=document.getElementById("submits");
const mytext1=document.getElementById("subcheck");
const mytext2=document.getElementById("radiocheck");

submit.onclick=function(){
    if(checkbox.checked){
        mytext1.textContent="you have subscribed";
    }
    else{
        mytext1.textContent="you haven't subscribed";
    }
   

    if(visabtn.checked){
        mytext2.textContent="you are paying using VISACARD";
    }
     else if(masterbtn.checked){
        mytext2.textContent="you are paying using MASTERCARD";
    }
     else if(paypalbtn.checked){
        mytext2.textContent="you are paying using PAYPAL";
    }
    else{
       mytext2.textContent="please choose a  paying method";
    }
}

/**
 let guess;
let minimum=50;
let maximum=100;
let answer=Math.floor(Math.random()*(maximum-minimum)+minimum);
let running=true;
let attempts=0;
while(running){
    guess=window.prompt(`guess a number between ${minimum} and ${maximum}`)
    guess=Number(guess);
if(guess>maximum||guess<minimum){
    window.alert("please enter a valid number");
}
 else if(isNaN(guess)){
     window.alert("please enter a valid number");
}
else if(guess==null){
    break;
}
else{
    attempts++;
    if(guess>answer){
         window.alert("too high");
        }
    else if(guess<answer){
             window.alert("too low ");
            }
    else{
         window.alert("correct the number was " +answer+" yo got it in "+attempts+" attempts");
         running=false;
     }
}
}
 */





 






