function syncFail() {
  throw new Error("Synchronous failure");
}
try {
  syncFail();
} catch (error) {
  console.log("Caught error:", error.message);
}

function asyncFail() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = false;
      success ? resolve("Sucesses") : reject(new Error("Asynchronous failure"));
    }, 1000);
  });   
}
asyncFail().then((message) =>{
    console.log(message);
})
.catch((error)=>{
    console.log("Caught error:", error.message);
})