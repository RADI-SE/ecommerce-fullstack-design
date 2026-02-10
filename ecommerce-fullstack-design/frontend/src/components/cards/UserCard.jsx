import React from 'react'
import { UserCircle } from "lucide-react";


function UserCard({ image, line1, line2 }) {
  return (
      <div className="UserCard">
                <div className="user w-[200px] h-[150px] flex flex-col justify-center items-center bg-blue-200 font-semibold border rounded-md text-white ">
                    <div className='flex flex-row justify-start items-center gap-2'>
                        <div className=" flex justify-center items-center w-[44px] h-[44px] rounded-full bg-gray-200 ">
                         <UserCircle className="w-8 h-8 text-gray-400" />
                        </div>
                        <div className='flex flex-col justify-start items-start leading-tight text-black'>
                            <p>Hi, user <br /></p>
                            <p>let’s get stated</p>
                        </div>

                    </div>
                    <div>
                        <button className=' w-[180px] h-[30px] mt-2 px-4 py-1 bg-blue-500 text-white font-semibold rounded-md'>Join now</button>
                    </div>
                    <div>
                        <button className=' w-[180px] h-[30px] mt-2 px-4 py-1 bg-white text-blue-500 font-semibold rounded-md'>Join now</button>
                    </div>
                
                </div>
            </div>
  )
}

export default UserCard