import React from 'react';
import FintechSVG from '../assets/FintechSVG.tsx';
import vendas from '../assets/vendas.svg';
import resumo from '../assets/resumo.svg';
import sair from '../assets/sair.svg';
import contato from '../assets/contato.svg';
import webhooks from '../assets/resumo.svg';
import configuracoes from '../assets/configuracoes.svg';
import { NavLink } from 'react-router-dom';




const Sidenav
 = () => {
  return (
    <nav className='sidenav box bg-3'>
      <FintechSVG title='Fintech Logo' />
      <ul>
        <li>
          <span>
            <img src={resumo} alt='Resumo' />
          </span>
          <NavLink to= '/'>Resumo</NavLink>
        </li>
        <li>
          <span>
            <img src={vendas} alt='Vendas' />
          </span>
          <NavLink to='/vendas'>Vendas</NavLink>
        </li>
        <li>
          <span>
            <img src={webhooks} alt='Webhooks' />
          </span>
          <a href=''>Webhooks</a>
        </li>
        <li>
          <span>
            <img src={configuracoes} alt='Configurações' />
          </span>
          <a href=''>Configurações</a>
        </li>
        <li>
          <span>
            <img src={contato} alt='Contato' />
          </span>
          <a href=''>Contato</a>
        </li>
        <li>
          <span>
            <img src={sair} alt='Sair' />
          </span>
          <a href=''>Sair</a>
        </li>
      </ul>
    </nav>
  )
}

export default Sidenav
