let popupEle = document.getElementById("popup");

let submitEle = document.getElementById("btn")

let okEle = document.getElementById("okbtn")

submitEle.addEventListener("click", () =>{
    popupEle.classList.add("open-popup");
})

okEle.addEventListener("click", () =>{
    popupEle.classList.remove("open-popup");
})