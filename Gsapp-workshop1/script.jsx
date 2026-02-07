// // const box = document.querySelector(".box");

// // box.computedStyleMap.transform = "translateX(100px)"


// import gsap from "gsap";

// // gsap.to(".box",{
// //     x:300,
// //     duration: 10, 
// //     backgroundColor : "green",  
// //     delay : 3,
// // })
// // // to ka ulta hota hai 

// gsap.from(".box",{
//     x:300,
//     rotate: 90,
//     duration: 10,
//     // delay : 3,
// })

// ---------------------------------------------------------------------------------


// import  gsap from "gsap";

// gsap.to('.box',{
//     y: 0,
//     duration: 5,
//     stagger: 1,
//     repeat: -1,
//     yoyo: true
// })


// -----------------------------------------------------------------------------------------


import  gsap  from "gsap";

const para  = document.querySelector("p")

const text = para.innerHTML
const spans = text.split("").map((char)=>{
    if(char === " "){
        return "<span>&nbsp;</span>"
    }
    return `<span>${char}</span>`

}).join("")

// console.log(spans)
para.innerHTML = spans


gsap.to("p span",{
    y: 0,
    duration: 0.7,
    repeat: -1,
    stagger: 0.05,
    yoyo: true

})