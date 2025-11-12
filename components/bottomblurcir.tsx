


import React from 'react'

const BottomBlurCir = () => {
  return (
    <div className="absolute w-full h-[500px]  flex  items-end justify-center">
    <div className="relative w-[600px] h-[150px] flex justify-center items-start gap-10">
        
      <div className="absolute -bottom-230 left-[250px] w-190 h-190 bg-[#30336D] rounded-full filter blur-3xl opacity-75"></div>
      <div className="absolute -bottom-230 -left-[350px] w-190 h-190 bg-[#5559AE] rounded-full filter blur-3xl opacity-75"></div>
      <div className="absolute -bottom-230 w-113 h-190   bg-[#8D91E9]/43 rounded-full filter blur-3xl opacity-75"></div>
    </div>
    </div>

     
  )
}

export default BottomBlurCir
