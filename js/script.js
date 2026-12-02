const p = document.querySelector("p");
async function coolLoadThing(){
  
    for (let i=0; i<3; i++){
    setTimeout(()=>{
      p.textContent+=". ";
      if (i > 3){
        p.textContent="loading";
      }
      else if (i>2){
        p.textContent+=".";
    }1000)
    }
}
