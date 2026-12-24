let heading=document.querySelector("h1");
console.log(heading);
// console.log(heading.innerText);
// console.log(heading.innerHTML);
// console.log(heading.textContent);

//UPDATE THE DOM
//mostly we used to update-> we can use innerText,innerHTML
heading.innerText="hey this is javaScript";
heading.innerText="hey this is <span style='color:salmon'>Abishek</span>";//it prints tag not a style or color
heading.textContent="hey this is <span style='color:salmon'>Abishek</span>";
heading.innerHTML="hey this is <span style='color:salmon'>Abishek</span>";//

let details=document.querySelector("details");
console.log(details);
console.log(details.innerText);//it returns 


