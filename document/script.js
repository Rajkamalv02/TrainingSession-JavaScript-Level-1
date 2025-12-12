document.getElementById('btn').addEventListener('click',()=>{
    let para = document.getElementById('txt');
    para.innerHTML = "Text Change";
    document.getElementById('btn').innerHTML = "Button clicked !!!"
})