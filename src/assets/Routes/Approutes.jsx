import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Recommendations from '../pages/Recommendations'

function Approutes() {
  return (
    <Routes>
    <Route path='/' element={<Home/>}></Route>
    <Route path='/recommendation' element={<Recommendations/>}></Route>
    </Routes>
  )
}

export default Approutes