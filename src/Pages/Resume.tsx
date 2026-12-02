import React from 'react'
import { DataContext } from '../context/DataContext';

const Resume = () => {
  const { data } = React.useContext(DataContext);

  return (
    <section>
      <div className='resumo flex mb'>
        <div className='box'>
          <h2>Vendas</h2>
          <span>
            {
              data &&
              data.filter((item) => item.status != 'falha')
                .reduce((acc, item) => acc + item.preco, 0)
                .toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})
            }
          </span>
        </div>
        <div className='box'>
          <h2>Recebido</h2>
          <span>
            {
              data &&
              data.filter((item) => item.status === 'pago')
                .reduce((acc, item) => acc + item.preco, 0)
                .toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})
            }
          </span>
        </div>
        <div className='box'>
          <h2>Processando</h2>
          <span>
            {
              data && data.filter((item) => item.status === 'processando')
                .reduce((acc, item) => acc + item.preco, 0)
                .toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})
            }
          </span>
        </div>
      </div>
      <div className='box mb'>Gráficos</div>
    </section>
  )
}

export default Resume