import React, { useState } from 'react'
import Login from './Component/Login'
import Users from './Component/Users'
const App = () => {

  const [User, setUser] = useState({
    name: '',
    price: '',
    url: ''
  })
  const [Data, setData] = useState([])
  const [Toggle, setToggle] = useState(false)
  const [Update, setUpdate] = useState(null)
  let deletefn = (i) => {
    Data.splice(i, 1)
    setData([...Data])
  }
  let updatefn = (ind) => {
    setToggle(pre => !pre)
    setUser(Data[ind])
    setUpdate(ind)
  }

  return (
    <>
      {Toggle ?
        <div className=' bg-[#e7f1fc] min-h-screen'>
          <nav className='bg-white px-5 py-3 flex items-center justify-between'>
            <h1 className='text-2xl text-black font-semibold'>PRODUCT</h1>
            <button onClick={() => setToggle(pre => !pre)} className='bg-black py-2 px-10 text-xl rounded text-white cursor-pointer'>ADD</button>
          </nav>
          <div className='flex flex-wrap gap-5 py-5 justify-center'>
            {Data.map((val, index) => (<Users val={val} index={index} deletefn={deletefn} updatefn={updatefn} />))}
          </div>
        </div>
        : (<Login settoggle={setToggle} setupdate={setUpdate} update={Update} setuser={setUser} data={Data} setdata={setData} user={User} />)}
    </>
  )
}

export default App
