import React from 'react';
import { DataContext } from '../context/DataContext';
import VendaItem from '../Components/VendaItem';

const Vendas = () => {
  const { data } = React.useContext(DataContext);

  return (
    <div>
      <ul>
        {data && data.map((item) => (
          <li key={item.id}>
            <VendaItem venda={item} />
          </li>
        ))}
      </ul>
    </div>
  )
};

export default Vendas;
