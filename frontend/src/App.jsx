import React from 'react'
import {Link, Routes, Route} from 'react-router-dom'
import AllTodos from './components/AllTodos'
import UpdateTodo from './components/UpdateTodo'



const App = () => {
  return (


    <div className='container-fluid mx-0'>
      
      <Routes>
        <Route path='/' element={<AllTodos />} />
        <Route path="/updateTodo/:id" element={<UpdateTodo />} />
      </Routes>
    </div>
  )
}

export default App