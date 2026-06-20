const bars = document.querySelector(".fa-bars");
const sidebar = document.querySelector(".sidebar");
const deleteButton=document.querySelector(".fa-xmark");

bars.addEventListener("click", () => {
 sidebar.classList.toggle("showSidebar");
})

deleteButton.addEventListener("click",()=>{
    sidebar.classList.remove("showSidebar");
})