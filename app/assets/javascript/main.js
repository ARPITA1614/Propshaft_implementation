console.log("Propshaft enabled running!!!!!!!!!!!!!!!!")
document.addEventListener("DOMContentLoaded",()=>{
    const msg=document.createElement("p");
    msg.innerText="Js loaded via propshaft";
    document.body.appendChild(msg);
});

//$env:RAILS_ENV="production"
//rails assets:precompile