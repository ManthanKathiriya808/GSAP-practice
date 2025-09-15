import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'

const TimeLine = () => {

    const timeline = gsap.timeline({
        repeat:-1,
        repeatDelay:1,
        yoyo:true
    
    })

    useGSAP(()=>{
        timeline.to(".first",{
            x:400,
            rotation:360,
            duration:3,
            borderRadius:"100%",
            ease:"back.inOut"
        })
        .to(".second",{
             x:400,
            rotation:360,
            duration:3,
            borderRadius:"0%",
            ease:"back.inOut"
        })
        .to(".third",{
             x:600,
            rotation:360,
            duration:3,
            borderRadius:"100%",
            ease:"back.inOut"
        })
        .to(".third",{
             y:-400,
            rotation:90,
            duration:3,
            borderRadius:"0%",
            ease:"back.inOut"
        })
        .to(".third",{
             x:800,
            rotation:360,
            duration:3,
            borderRadius:"100%",
            ease:"back.inOut"
        })
    },[])

  return (
    <div  className=' h-dvh '>
        <h1 className='text-8xl text-white text-center'>TimeLine</h1>
        <div className="first my-15 bg-blue-500 p-15 rounded-xl  w-10 h-10 ">
            
        </div>
        <div className="second my-15 bg-yellow-500  p-15 rounded-full  w-10 h-10 ">
            
        </div>
        <div className="third my-15 border-5 border-pink-400 border-dotted  p-15 w-10 h-10 ">
            
        </div>
    </div>
  )
}

export default TimeLine