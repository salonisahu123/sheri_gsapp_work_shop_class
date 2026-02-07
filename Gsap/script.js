gsap.to(".box",{
    x:400,
    duration:2,
    rotation:360,
    scale:0.5,
    backgroundColor:"red",
    borderRadius:"50%",
    ease:"bounce",
    repeat:-1,
    yoyo:true,
    stagger:0.2,
    delay:1,
    opacity:0.5 ,
    skewX:45,
    skewY:45,     
    ease:"power1.inOut",
})
gsap.from(".box2",{
    x:400,
    y:200,
    duration:2,
    delay:1,
    rotation:360,
    scale:0.5,
    backgroundColor:"red",
    borderRadius:"50%",
    ease:"bounce",
    repeat:-1,
    yoyo:true,
    stagger:0.2,
    delay:1,
    opacity:0.5 ,
    skewX:45,
    skewY:45,     
    ease:"power1.inOut",

})
// gsap.from("h1",{
    // y: -100,
    // duration: 1,
    // stagger: 0.2,
    // ease: "bounce",
    // opacity: 0,
    // scale: 0.5, 
    // rotation: 360,
    // transformOrigin: "50% 50%",
    // delay: 0.5,
    // repeat: -1,
    // yoyo: true,
    // ease: "power1.inOut",
// })
gsap.from("h1",{
    opacity: 0,
    duration: 1,
    y: 30,
    delay: 1,
    stagger: 0.3,
    // stagger: -1,
    repeat: 5,

})
gsap.from("h2", {
  color: "red",
  duration: 5,
  delay: 2,
  repeat: -2,
  opacity: 0,
});

gsap.to(".babba", {
    x: 900,
    duration: 5,
    delay: 2,
    rotation: 360,
    repeat: -1,
    yoyo: true,

})

gsap.to(".babba2", {
    x: 900,
    duration: 5,
    delay: 2,
    rotation: 360,
    repeat: -1,
    yoyo: true,

})

// ------------------------------------------------------------------------------------------

// // GSAP Timeline and how to control it ------------
// var tl = gsap.timeline()

// tl.from("h2", {
//     y: -20,
//     opacity: 0,
//     duration: 1,
//     delay:1,   
// })
// tl.from(" h4", {
//     y: -20,
//     opacity: 0,
//     duration: 1,
//     // delay:1,  
//     stagger:0.3, 
// })