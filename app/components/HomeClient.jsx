'use client'
import React, { use, useEffect, useState } from 'react'

const HomeClient = () => {
  const [user, setUser] = useState([])
  useEffect(() => {
  const getUserInfo = async()=>{
      const response = await fetch(process.env.NEXT_PUBLIC_API_URL)
      const user = await response.json();
      setUser(user.data);
  }
  getUserInfo();
  }, [])
  if (user.length===0) {
    return <p>Loading...</p>
  }
  return (
 <>
   <h1 className="text-2xl">User Info</h1>
   <p>Name:{user.name}</p>
   <p>Address:{user.address}</p>
   <p>Phone:{user.phone}</p>
 </>
  )
}

export default HomeClient