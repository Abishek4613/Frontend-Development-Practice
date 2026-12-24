let url="https://fakestoreapi.com/products";

// fetch(url)
// .then((res)=>{
//     return res.json();
// })
// .then((data)=>{
//     console.log(data);
// })
// .catch((err)=>{
//     console.log(err); 
// });

async function fetchData(){
    try{
        let res=await fetch(url);
        console.log(res);
        let data=await res.json();
        console.log(data);

    }
    catch(err){
        console.log(err.message);
    }
}

fetchData();