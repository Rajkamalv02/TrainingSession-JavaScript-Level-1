for(var i=1;i<=3;i++){
    console.log(i);
}
console.log("Leakage: ",i);// leakage of i

// To fix this, create a private scope

(function (){
    for(var j=1;j<=3;j++){
    console.log(j);
}
})();
//console.log("Leakage ",j); // reference error
