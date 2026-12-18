let form=document.querySelector("form");
console.log(form);

form.onsubmit=(event)=>{
    event.preventDefault();
    let username=document.getElementById("username");
    console.log(username.value);
    let password=document.getElementById("password");
    console.log(password.value);
    console.log("Form has been submiteed")
}