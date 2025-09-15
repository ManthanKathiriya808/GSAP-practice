import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'
import { ScrollTrigger } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger) 
const Text = () => {

    useGSAP(()=>{
            gsap.to("#text",{
                opacity:1,
                y:0,
            
                scrollTrigger:{
                    start : "bottom bottom",
                   
                    end:"top top",
                    scrub:true
                }
            })
    },[])

  return (
    <div className='h-screen w-full'>
        <h1 id='text' className='text-8xl text-white opacity-0 translate-y-10 text-center'>Text</h1>
        
      
    </div>
  )
}

export default Text