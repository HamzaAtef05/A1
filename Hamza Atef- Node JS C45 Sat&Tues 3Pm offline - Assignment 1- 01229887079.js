q1=function(){
    let x='123'
    let y= parseInt(x);
    console.log(y+7);
}
q1();
q2=function(){
    let x=1
    if (x!=1){
        console.log("Invalid");
    }
}
q2();
q3=function(){
    for(i=0; i<10;i++){
        if(i%2==0){
            i+=1;
        }
        console.log("the answer of 3: "+ i);
        
    }
}
q3();
q4=function(){
    let x=[1,2,3,4,5]
    let result = x.filter((ele,index,arr)=>{
        return ele%2==0
    })
    console.log("the answer of 4: "+result);
}
q4();
q5= function (){
    let x=[1,2,3]
    let y = [4,5,6]
    let result = [...x,...y]
    console.log("the answer of 5: "+ result);
}
q5();
q6= function(){
    let x =2
    switch(x){
        case 1:
            console.log("Sunday");
            break;
        case 2:
            console.log("Monday");
            break;    
        case 3:
            console.log("Tuesday");
            break;
        case 4:
            console.log("Wednesday");
            break;
        case 5:
            console.log("Thursday");
            break;
        case 6:
            console.log("Friday");
             break;   
        case 7:
            console.log("Saturday");
            break;                
    }
}
q6()
q7= function(){
    let x=["a","ab","abc"]
    let result = x.map((ele,index,arr)=>{
        return ele.length;
    })
    console.log("the answer of 7: "+ result);
}
q7();
q8 =function(){
    let x=15
    if (x%3==0&&x%5!=0){
        console.log("the number is divisble by 3 only");
    } else if (x%3!=0&&x%5==0){
        console.log("the number is divisble by 5 only");
    } else if (x%3!=0&&x%5!=0){
        console.log("the number is not divisible by both of them");
    }else if (x%3==0&&x%5==0){
        console.log("the number is divisible by both of them");}
}
q8();
const q9=()=>{
    let x=5
    let y=x**2
    console.log("the answer of 9: "+y);
}
q9();
const person = {
    name:"John",
    age: 25
};
let {name,age}=person;
console.log(person.name+" "+"is"+" "+person.age+" "+"years old");

q11=function(a,b,c,d,e){
    let sum = a+b+c+d+e
    console.log("the answer of 11 is: "+sum);
}
q11(1,2,3,4,5);

const q12 = new Promise ((resolve)=>{
    setTimeout(()=> resolve ("Success"),3000);
});
console.log(q12);

q13= function(){
    let x=[1,3,7,2,4]
    let largest=0
    for(let i=0;i<x.length;i++){
        if(x[i]>largest){
            largest = x[i]
        }
    }
    console.log("the answer of 13 is: "+largest);
    
}
q13()

q14=function(){
    const object = {name: "John", age: 30}
    console.log("the answer of 14 is: "+ Object.keys(object));
}
q14()

q15=function(){
    let text ="The quick brown fox"
    const arr=text.split(" ")
    console.log("the answer of 15 is: "+arr);
    
}
q15()
