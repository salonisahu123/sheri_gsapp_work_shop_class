import gsap from "gsap/src";
import { ScrollTrigger } from "gsap/all";


gsap.registerPlugin(ScrollTrigger)

gsap.to("section.box",{
    "--progress": "100%",
    duration:10,
    scrollTrigger:{
        trigger:".box",
        markers: true,
        start: "top 30%",
        scrub: 3,
        pin: true

    }
})