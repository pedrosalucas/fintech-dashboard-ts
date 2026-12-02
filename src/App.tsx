import React from 'react'
import './Style.css'
import Sidenav from './Components/Sidenav'
import Resume from './Pages/Resume'
import Header from './Components/Header'
import Vendas from './Pages/Vendas'
import { DataContextProvider } from './context/DataContext'

function App() {

  return (
    <DataContextProvider>
      <div className="container">
        <Sidenav />
        <main>
          <Header />
          <Resume />
          <Vendas />
        </main>
      </div>
    </DataContextProvider>
  )
}

export default App
