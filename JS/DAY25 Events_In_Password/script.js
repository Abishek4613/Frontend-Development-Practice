let input=document.querySelector("input");
console.log(input);
let button=document.querySelector(".button");
console.log(button);

let isVisible=true;
button.addEventListener("click",()=>{
    if(isVisible){
        input.setAttribute("type","text");
        isVisible=!isVisible;
        button.innerText="Hide Password";
    }
    else{
        input.setAttribute("type","password");
        isVisible=!isVisible;
        button.innerText="Show Password";
    }
});

