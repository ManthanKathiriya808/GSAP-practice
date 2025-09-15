import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/all"
import { useRef } from "react"


gsap.registerPlugin(ScrollTrigger)

const ScrollTriggers = () => {

    const scrollRef = useRef()

    useGSAP(()=>{
        const boxes = gsap.utils.toArray(scrollRef.current.children);

        boxes.forEach((box)=>{
            gsap.to(box,{
                x: 200 * (boxes.indexOf(box) + 5) ,
                rotation:360,
                scale:1.5,
                borderRadius:"100%",
                ease:"power1.inOut",
           
                scrollTrigger:{
                    trigger:box,
                    start: 'bottom bottom',
                    end : 'top 10%',
                    scrub:true
                }
            })
        })

    },{ scope : scrollRef})

  return (
    <div className="h-screen ">
              <h1 className='text-8xl text-white text-center'>Scroll Trigger</h1>
              <div className="boxes  my-40 mx-10 w-full" ref={scrollRef} >
                    <div id="rose-box" className="box w-20 h-20 bg-rose-600 rounded-lg ">

                    </div>
                    <div id="indigo-box" className="box w-20 h-20 bg-indigo-600 rounded-lg ">

                    </div>
              </div>
    </div>
  )
}

export default ScrollTriggers