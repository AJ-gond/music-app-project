const menuBtn=document.querySelector("#menu-btn");
const navbar=document.querySelector("#navbar");

 menuBtn.addEventListener("click", ()=>{
      navbar.classList.toggle("open");
});
const searchBtn=document.querySelector("#search-Btn");
const contant =document.querySelector("#contant");
const closeBtn =document.querySelector("#close-btn")
searchBtn.addEventListener("click", (e)=>{
       e.stopPropagation();
      contant.classList.toggle("open");
      
}
)
closeBtn.addEventListener("click", ()=>{
      contant.classList.remove("open")
})
