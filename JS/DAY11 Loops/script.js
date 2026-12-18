console.log("Hellow this is loop  class");

let count=0;
while(count<=10){
    console.log("count"+count);
    
    if(count<=10){
        console.log(count);
    }
    count++;
}

let str="sundarlal chaddha";
let i=0;
let strWithoutVowel="";

while(i<str.length){
    if(str[i]=="a"||str[i]=="e"||str[i]=="i"||str[i]=="o"||str[i]=="u"){
        // console.log("this is vowel")
    }
    else{
        strWithoutVowel+=str[i];
        
    }
    i++;
}
console.log(strWithoutVowel);


//write a program using while loop top remove the vowel and one emoji instead of vowel 
let nam="abishek";
let j=0;
let op="";
while(j<nam.length){
    if(nam[j]=="a"||nam[j]=="e"||nam[j]=="i"||nam[j]=="o"||nam[j]=="u"){
       op+="😎";
    }
    else{
        op+=nam[j];
    }
    j++;
}
console.log(op);

//wap to check whether the specified string is palindrome 
//wap to check the number is divisible by 

//TASK
//wap to check whether the specified number is prime or not
let num=7;
let cnt=0;
let k=1;
while(k<=num){
    if(num%k==0){
        cnt++;
    }
    k++;
}
if(cnt==2){
    console.log(num+"is a prime number");

}
else{
    console.log(num+"is not prime number");
}

//wap to cout the no.of vowels in a string 
let word="sundarlal chaddha";
let g=0;
let noOfVowels=0;

while(g<word.length){
    if(word[g]=="a"||word[g]=="e"||word[g]=="i"||word[g]=="o"||word[g]=="u"){
       noOfVowels++;
    }
    else{
        
    }
    g++;
}
console.log(noOfVowels);

//electricity bill
// 0to 100 unit=3/unit
// 100 to 200 unit=5/unit
// 200 to 300 unit=7/units
// more than 300 unit=10/unit
// calculate the bill for 360 unit
let unit=prompt("Enter Your Units");
if(unit>300){
    console.log("your bill is "+unit*10);
}
else if(unit<300&&unit>200){
    console.log("your bill is "+unit*7);
}
else if(unit<200&&unit>100){
    console.log("your bill is "+unit*5);
}
else{
    console.log("your bill is "+unit*3);
}

//wap to count no.of prime numbers between 50to100



