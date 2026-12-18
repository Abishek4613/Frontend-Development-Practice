// //Conditional Statement
// if(false){
//     console.log("this is true block statement");
// }
// else{
//     console.log("this is false block statement");
// }
// //if else
// let age=9;
// if(age>10){
//     console.log("i am a teenage");
// }
// else{
//     console.log("i am a kid");
// }

// //if
// if(!null){
//     console.log("helo there this is true block");
// }
// //else if
// if(NaN){
//     console.log("this is  the first statement");
// }
// else if(true){

// }
// else if(true){

// }
// else if(true){

// }
// else{

// }

// //Switch Statement
// let day=3;
// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Invalid");
// }


//TASK
// let a=Number(prompt("Enter a 1st Number:"));
// let b=Number(prompt("Enter a 2nd Number:"));
// let operator=prompt("Enter the Operations you want to perform:- + * / % ");
// switch(operator){
//     case '+':
//         console.log(a+b);
//         break;
//     case '-':
//         console.log(a-b);
//         break;
//     case '*':
//         console.log(a*b);
//         break;
//     case '/':
//         console.log(a/b);
//         break;
//     case '%':
//         console.log(a%b);
//         break;
//     default:
//         console.log("Invalid");
// } 

let a=3;
let b=4;
let c=5;

switch(true){
    case a>b&&a>c:
        console.log(a+"is greater");
        break;
    case b>a&&b>c:
        console.log(b+"is greater");
        break;
    default:
        console.log(c+"is greater")
    
}