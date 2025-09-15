import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'

const Stagger = () => {

    useGSAP(()=>{

        gsap.to(".staggered",{
            y:300,
            yoyo:true,
            repeat:-1,
            borderRadius:"50%",
            duration:1,
            // stagger:0.3
            stagger:{
                amount:1.5,
                grid:[2,1],
                axis:"y",
                ease:"circ.inOut",
                from:"center"
            }
        })
    },[])

  return (
     <div  className=' h-dvh '>
        <h1 className='text-8xl text-white text-center'>Stagger</h1>
        <div className="div flex mt-30 justify-center gap-7">
            <div className="bg-indigo-200 staggered py-20 rounded-lg px-10 ">

            </div>
            <div className="bg-indigo-300 staggered py-20 rounded-lg px-10 ">

            </div>
            <div className="bg-indigo-400 staggered py-20 rounded-lg px-10 ">

            </div>
            <div className="bg-indigo-500 staggered py-20 rounded-lg px-10 ">

            </div>
            <div className="bg-indigo-600 staggered py-20 rounded-lg px-10 ">

            </div>
            <div className="bg-indigo-700 staggered py-20 rounded-lg px-10 ">

            </div>
            <div className="bg-indigo-800 staggered py-20 rounded-lg px-10 ">

            </div>
            <div className="bg-indigo-900 staggered py-20 rounded-lg px-10 ">

            </div>
        </div>
    </div>
  )
}

export default Stagger