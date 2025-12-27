
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from './router/Home'
import SignUp from './router/SignUp'
import Login from './router/Login'
import UserDetails from './router/UserDetails'


function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/register' element={<SignUp/>}></Route>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/userdetails' element={<UserDetails/>}></Route>

    </Routes>
    </BrowserRouter>
  )
}

export default App
