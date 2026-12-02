import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './Style.css'
import Sidenav from './Components/Sidenav'
import Resume from './Pages/Resume'
import Header from './Components/Header'
import Vendas from './Pages/Vendas'
import Venda from './Pages/Venda'
import { DataContextProvider } from './context/DataContext'

function App() {

  return (
    <BrowserRouter>
      <DataContextProvider>
        <div className='container'>
          <Sidenav />
          <main>
            <Header />
            <Routes>
              <Route path='/' element={<Resume />} />
              <Route path='/vendas' element={<Vendas/>} />
              <Route path='/vendas/:id' element={<Venda/>} />
            </Routes>
          </main>
        </div>
      </DataContextProvider>
    </BrowserRouter>
  )
}

export default App
