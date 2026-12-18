let mainBox=document.createElement("main");
console.log(mainBox);
let title=document.createElement("h2");
console.log(title);
let form=document.createElement("form");
console.log(form);
let usernameLabel=document.createElement("label");
console.log(usernameLabel);
let usernameInput=document.createElement("input");
console.log(usernameInput);
let passwordLabel=document.createElement("label");
console.log(passwordLabel);
let passwordInput=document.createElement("input");
console.log(passwordInput);
let submitBtn=document.createElement("input");
console.log(submitBtn);


// set attributes to the specific elements
 usernameInput.setAttribute("type","text");
 usernameInput.setAttribute("name","username");
 usernameInput.id="username";
 usernameInput.required=true;
 usernameInput.placeholder="Enter Usernamee";
 
 passwordInput.setAttribute("type","password");
 passwordInput.setAttribute("name","password");
 usernameInput.id="password";
 usernameInput.required=true;
 usernameInput.placeholder="Enter Password";
 
 usernameLabel.setAttribute("for","username");
 passwordLabel.setAttribute("for","password");

 submitBtn.setAttribute("type","submit");

 // Let's append the elements inside the UI
 document.body.appendChild(mainBox);
 mainBox.appendChild(title);
 mainBox.appendChild(form);
 form.append(
    usernameLabel,
    usernameInput,
    passwordLabel,
    passwordInput,
    submitBtn
 );
 
 // Adding textcontents to the label
 usernameLabel.innerText="Enter Username";
 passwordLabel.innerText="Enter Password";
 submitBtn.value="Login and Explore";
 title.innerText="Welcome Back";

 //Add styling to the form
 document.body.style.height="100vh";
 document.body.style.width="100%";
 document.body.style.display="flex";
 document.body.style.alignItems="center";
 document.body.style.justifyContent="center";
//  mainBox.style.border="2px solid blue";

mainBox.style.height="350px";
mainBox.style.width="400px";
mainBox.style.backgroundColor="violet";
mainBox.style.bo