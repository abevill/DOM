//=============
//    PART1
//=============

let mainEl = document.querySelector("main")
mainEl.style.backgroundColor = "purple";
console.log(mainEl)
mainEl.innerHTML = "DOM Manipulation"

//=================
//      PART 2
//=================

let navEl = document.getElementById("bar");
console.log(navEl);
navEl.style.backgroundColor = "red";
navEl.style.height = "30px";
navEl.style.color = "yellow";

//==================
//      Part3
//==================

const menuLinks = [
    {text: "about", href: "/about"},
    {text: "catalog", href: "/catalog"},
        {text: "orders", href: "/orders"},
        {text: "account", href: "/account"}
];


for(let i =0; i < menuLinks.length; i++){
    let a = document.createElement("a");
    a.href = menuLinks[i].href;
    a.textContent = menuLinks[i].text;
    navEl.appendChild(a);
}