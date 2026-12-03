
function coolLoadThing(){
  const p = document.querySelector("p");
  let dots=0;
    setInterval(()=>{
      if (dots < 4){
        p.textContent+=". ";
        dots++;
      }else{
        p.textContent="loading";
        dots=0;
      }
    }, 1000);}
coolLoadThing();
      
