import React from 'react'

export default function page({params}:{params:{techCode:string}}) {

    const {techCode} = params

  return (
    <div>
        <h1 className='text-2xl text-center'>
            สวัสดี อาจารย์ รหัส : {techCode}
        </h1>
        <hr />
        <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore, eligendi.
        </p>
    </div>
  )
}
