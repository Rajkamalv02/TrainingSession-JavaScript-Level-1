// const myPromise = new Promise((resolve,reject)=>{
//     setTimeout(()=> {
//         const success = true; 
//         if(success) resolve("Promise resolved successfully!");
//         else reject("Promise rejected!")
//     }, 2000);
// })
// console.log(myPromise);
// myPromise
//     .then((message)=>{
//         console.log(message);
//         console.log(myPromise);
//     })
//     .catch((error)=>{
//         console.log(error);
//     })

// const msgPromise = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         const msg = "Hello from the promise!"
//         resolve(msg)
//     }, 2000)
// })
// msgPromise.then((message)=>{
//     console.log(message);
// })

async function fetchData() {
    const data = await fetch('https://uselessfacts.jsph.pl/random.json')
    // console.log(data);
    const extractedData = await data.json();
    // console.log(extractedData);
    return extractedData;
}
const fetchedData =  fetchData();
console.log(fetchedData.then((data)=>{
    console.log(data.text);
}))