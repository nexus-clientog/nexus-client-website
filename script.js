const downloadButton=
document.getElementById("downloadButton");

const DOWNLOAD_LINK="";

downloadButton.addEventListener(
"click",
function(e){

if(!DOWNLOAD_LINK){

e.preventDefault();

alert(
"NEXUS CLIENT: o download ainda não foi publicado."
);

return;
}

downloadButton.href=DOWNLOAD_LINK;

}
);


const menu=
document.getElementById("menu");

const nav=
document.querySelector("nav");

menu.addEventListener(
"click",
()=>{

nav.style.display=
nav.style.display==="flex"
?"none"
:"flex";

nav.style.position="absolute";
nav.style.top="80px";
nav.style.left="0";
nav.style.right="0";
nav.style.padding="20px";
nav.style.background="#07070bee";
nav.style.flexDirection="column";

}
);


const observer=
new IntersectionObserver(
(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform=
"translateY(0)";

}

});

},
{threshold:.12}
);


document.querySelectorAll(
".feature,.buildCard,.updates article"
).forEach(el=>{

el.style.opacity="0";
el.style.transform="translateY(25px)";
el.style.transition=
"opacity .6s ease, transform .6s ease";

observer.observe(el);

});

