import React, { useState } from 'react'

const Login = ({ setuser, setdata, data, user, settoggle, update, setupdate }) => {
    let input = 'outline-none rounded p-2 text-lg border-gray-300 border-2'
    const [image, setImage] = useState(null)
    let updateuser = (e) => {
        let { value, name } = e.target;
        setuser((pre) => ({ ...pre, [name]: value }))
    }
    let handleImage = (e) => {
        let file = e.target.files[0];

        if (file) {
            setImage(file)
            setuser(pre => ({ ...pre, url: URL.createObjectURL(file) }))
        }
    }
    let submited = (e) => {
        if (!user.name || !user.price || !user.url) {
            alert("all feild are required")
            return
        }
        if (update !== null) {
            let copy = [...data];
            copy[update] = user;
            setdata(copy)
            setupdate(null)
        }
        else {
            e.preventDefault();
            setdata(pre => [...pre, user])
        }
        setuser({
            name: '',
            price: '',
            url: ''
        })
        settoggle(pre => !pre)
    }
    return (
        <div className='flex items-center justify-center h-screen bg-blue-950'>
            <form onSubmit={submited} action="" className='flex flex-col gap-5 w-90 bg-white p-5 rounded'>
                <div className='flex items-center justify-between'>
                    <h1 className='text-2xl text-blue-900'>Add Product</h1>
                    <h1 onClick={() => settoggle(pre => !pre)} className='text-2xl text-gray-600 cursor-pointer'>⛌</h1>
                </div>
                <input onChange={updateuser} value={user.name.slice(0, 30)} name='name' className={input} type="text" placeholder='enter product name' />
                <input onChange={updateuser} value={user.price.slice(0, 10)} className={input} name='price' type="number" placeholder='enter product price' />
                {/* <input onChange={updateuser} value={user.url} className={input} name='url' type="text" placeholder='enter image url' /> */}
                <div className="flex  gap-2">

                    <label
                        htmlFor="productImage"
                        className="text-gray-600 p-2 bg-gray-200 border-gray-300 rounded cursor-pointer text-center"
                    >
                        {image ? image.name : "Choose File"}
                    </label>

                    <input
                        id="productImage"
                        type="file"
                        accept="image/*"
                        onChange={handleImage}
                        className="hidden"
                    />
                </div>
                <button className='bg-blue-700 p-2 text-2xl rounded text-white cursor-pointer'>Submit</button>
            </form>
        </div>
    )
}

export default Login
