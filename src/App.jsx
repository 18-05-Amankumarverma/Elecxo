import './App.css'
import { Routes, Route } from 'react-router'
import Error from './components/Error/Error'
import Home from './components/Pages/Home'
import Layout from './Layout'
import ShoppingCart from './components/Pages/ShopingCart'
import SignIn from './components/sign-in/SignIn'
import SignUp from './components/signUp/signUp'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='/signIn' element={<SignIn/>}/>
          <Route path='/signUp' element={<SignUp/>}/>
          <Route path='/home' element={<Home />} />
          <Route path='/checkout' element={<ShoppingCart/>}/>
          <Route path='*' element={<Error />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
