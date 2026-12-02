import React from 'react';
import FintechSVG from '../assets/FintechSVG.tsx';
import vendas from '../assets/vendas.svg';
import resumo from '../assets/resumo.svg';
import sair from '../assets/sair.svg';
import contato from '../assets/contato.svg';
import webhooks from '../assets/resumo.svg';
import configuracoes from '../assets/configuracoes.svg';




const Sidenav
 = () => {
  return (
    <nav className='sidenav box bg-3'>
      <FintechSVG title='Fintech Logo' />
      <ul>
        <li>
          <img src={resumo} alt='Resumo' />
          <a href=''>Resumo</a>
        </li>
        <li>
          <img src={vendas} alt='Vendas' />
          <a href=''>Vendas</a>
        </li>
        <li>
          <img src={webhooks} alt='Webhooks' />
          <a href=''>Webhooks</a>
        </li>
        <li>
          <img src={configuracoes} alt='Configurações' />
          <a href=''>Configurações</a>
        </li>
        <li>
          <img src={contato} alt='Contato' />
          <a href=''>Contato</a>
        </li>
        <li>
          <img src={sair} alt='Sair' />
          <a href=''>Sair</a>
        </li>
      </ul>
    </nav>
  )
}

export default Sidenav
