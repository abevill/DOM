//=============
//    PART1
//=============

let mainEl = document.querySelector("main")
mainEl.style.backgroundColor = "var(--main-bg)";
mainEl.innerHTML = "<h1>DOM Manipulation</h1>"
mainEl.classList.add("flex-ctr");

//=================
//      PART 2
//=================

let topMenuEL = document.getElementById("top-menu");
topMenuEL.style.height = "100%";
topMenuEL.style.backgroundColor = "var(--top-menu-bg)";
topMenuEL.classList.add("flex-around");

//==================
//      Part3
//==================

// const menuLinks = [
//     {text: "about", href: "/about"},
//     {text: "catalog", href: "/catalog"},
//         {text: "orders", href: "/orders"},
//         {text: "account", href: "/account"}
// ];

var menuLinks = [

  {text: 'about', href: '/about'},

  {text: 'catalog', href: '#', subLinks: [

    {text: 'all', href: '/catalog/all'},

    {text: 'top selling', href: '/catalog/top'},

    {text: 'search', href: '/catalog/search'},

  ]},

  {text: 'orders', href: '#' , subLinks: [

    {text: 'new', href: '/orders/new'},

    {text: 'pending', href: '/orders/pending'},

    {text: 'history', href: '/orders/history'},

  ]},

  {text: 'account', href: '#', subLinks: [

    {text: 'profile', href: '/account/profile'},

    {text: 'sign out', href: '/account/signout'},

  ]},

];

for(let i =0; i < menuLinks.length; i++){
    let a = document.createElement("a");
    a.href = menuLinks[i].href;
    a.textContent = menuLinks[i].text;
    topMenuEL.appendChild(a);
}

//=========================
//      PART 2 of LAB
//=========================


//==========================
//          PART3
//==========================


let subMenuEl = document.getElementById("sub-menu");
subMenuEl.style.height = "100%";
subMenuEl.style.backgroundColor = "var(--sub-menu-bg)";
subMenuEl.classList.add("flex-around");
subMenuEl.style.position = "absolute";
subMenuEl.style.top = "0";

//==============================
//          PART 4
//==============================

let topMenuLinks = topMenuEL.querySelectorAll("a");
function buildSubmenu(subLinks){
subMenuEl.innerHTML = "";
for (let i = 0; i < subLinks.length; i++){
    let a = document.createElement("a");
    a.href = subLinks[i].href;
    a.textContent = subLinks[i].text;
    subMenuEl.appendChild(a);
}
}

topMenuEL.addEventListener("click", function(event){
    event.preventDefault();
    if(event.target.tagName !== "A"){
   return;
    }
    console.log(event.target.textContent);
    let wasActive = event.target.classList.contains("active");
    for(let i = 0; i < topMenuLinks.length; i++){
        topMenuLinks[i].classList.remove("active");
    }
    let clickedLink;
    for(let i = 0; i < menuLinks.length; i++){
        if (menuLinks[i].text === event.target.textContent){
            clickedLink = menuLinks[i];
            break;
        }
    }

    if (wasActive === false){
        event.target.classList.add("active");
    }
if (wasActive === false && clickedLink.subLinks){
buildSubmenu(clickedLink.subLinks);
subMenuEl.style.top = "100%";
} else {
    subMenuEl.style.top = "0";
}
if (clickedLink.text === "about"){
    mainEl.innerHTML = "<h1>About</h1>";
}
});


//=====================
//        PART5
//=====================

subMenuEl.addEventListener("click", function(event){
    event.preventDefault();
    if(event.target.tagName !== "A"){
        return;
    }
    console.log(event.target.textContent);
    subMenuEl.style.top = "0";

    for(let i = 0; i < topMenuLinks.length; i++){
        topMenuLinks[i].classList.remove("active");
    }
    mainEl.innerHTML = "<h1>" + event.target.textContent + "</h1>";
});
