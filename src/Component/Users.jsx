import React from 'react'

const Users = ({ val, index, deletefn, updatefn }) => {
    let h1 = 'text-xl w-70 text-black'
    return (
        <div className=' flex-col flex justify-between h-fit rounded bg-white p-1 gap-2 '>
            <img className='w-80 h-80 rounded object-cover' src={val.url} alt="" />
            <div className=''> 
                <h1 className={h1}>{val.name}</h1>
                <h1 className='text-2xl font-semibold w-60 text-green-900'>₹{val.price}</h1>
            </div>
            <div className='flex items-center justify-between'>
                <button onClick={() => deletefn(index)} className='bg-red-900 py-2 px-8 text-xl rounded text-white cursor-pointer'>Delete</button>
                <button onClick={() => updatefn(index)} className='bg-green-900 py-2 px-8 text-xl rounded text-white cursor-pointer'>Update</button>
            </div>
        </div>
    )
}

export default Users
