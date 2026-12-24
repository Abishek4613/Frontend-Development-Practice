// let promise1=new Promise(function(resolve,reject){
//     let data="";
//     if(data){
//         resolve("Data has been received"+ data);
//     }
//     else{
        //         reject("Sorry the data is not available");
        //     }
        // });
        // console.log(promise1);

        // promise1
        // .then(function(data){
        //     console.log(data);
        // })
        // .catch(function(err){
//     console.log(err);
// });

let url="https://api.github.com/users";

let table=document.createElement("table");
table.setAttribute("border","1");
table.innerHTML=`
<thead>
    <tr>
        <th>SI.No</th>
        <th>User Name</th>
        <th>GitHub Link</th> 
        <th>Image</th>
    </tr>
</thead>
<tbody></body>
`;

document.body.append(table);
let tbody=document.querySelector("tbody");
fetch(url)
    .then((res)=>res.json())
    .then((data)=>{
        console.log(data);
        data.forEach((element)=>{
            console.log(element.login);
            let row=document.createElement("tr");
            row.innerHTML=`
            <td>${element.id}</td>
            <td>${element.login}</td>
            <td>${element.html_url}</td>
            <td><img src=${element.avatar_url} height=200px/></td>`;
            tbody.append(row);
        })
    })


    