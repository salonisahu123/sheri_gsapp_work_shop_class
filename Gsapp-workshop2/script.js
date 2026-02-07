import gsap from "gsap/src";
import { ScrollTrigger } from "gsap/all";


gsap.registerPlugin(ScrollTrigger)

gsap.to(".box",{
    x: 680,
    duration: 15,
    scrollTrigger:{
        trigger:".box",
        scrub:1,  //1 to 5
        markers: true,
        start:"0% 50%", //" [trigger position][screen position]"
        end:"0% 25%",
        pin: true

    }
})




