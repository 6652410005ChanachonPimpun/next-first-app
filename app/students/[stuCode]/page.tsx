import React from 'react'

export default function page({params}:{params:{stuCode:string}}) {

    const {stuCode} = params

  return (
    <div>
        <h1 className='text-2xl text-center'>
            สวัสดี น.ศ.รหัส : {stuCode}
        </h1>
        <hr />
        <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore, eligendi.
        </p>
    </div>
  )
}
