import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'

const Square = () => {

    useGSAP(()=>{
        gsap.to(".square",{
            x:400,
            repeat:-1,
            yoyo:true,
            duration:2,
            rotation:360,
            ease:"power1.inOut"
        })

        gsap.from(".circle",{
            x:400,
            repeat:-1,
            yoyo:true,
            duration:2,
            rotation:360,
            ease:"power1.inOut"
        })

        gsap.fromTo(".dotted-circle",{
            x:100,
            rotation:0,
            borderRadius:"0%"
        },{
            x:400,
            repeat:-1,
            borderRadius:"100%",
            yoyo:true,
            duration:2,
            rotation:360,
            ease:"power1.inOut"
        })
    },[])

  return (
    <div className='w-full h-dvh '>
        <h1 className='text-8xl text-white text-center' >From To FromTo</h1>
        <div className="square my-15 bg-blue-500 p-15 rounded-xl  w-10 h-10 ">
            
        </div>
        <div className="circle my-15 bg-yellow-500  p-15 rounded-full  w-10 h-10 ">
            
        </div>
        <div className="dotted-circle my-15 border-5 border-pink-400 border-dotted  p-15 w-10 h-10 ">
            
        </div>
    </div>
  )
}

export default Square