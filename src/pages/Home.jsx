import React, { use } from 'react'
import { toggleTheme } from '../ReduxSlices/themeSlice'
import { useSelector } from 'react-redux'



const Home = () => {
  const isDark = useSelector((state) => state.theme.isDark)
  return (
    <div className={`text-red-500 mt-50 ${isDark ? 'bg-black text-white' : 'bg-white text-black'}`}
    > 

      
      Home</div> 
  )
}

export default Home 