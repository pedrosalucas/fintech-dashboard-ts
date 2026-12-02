import React from 'react';
import { useParams } from 'react-router-dom';
import useFetch from '../Hooks/useFetch';
import { TVenda } from '../context/DataContext';
import Loading from '../Components/Loading';

type SingleVenda = Omit<TVenda, 'data'>;

const Venda = () => {
  const { id } = useParams<{ id: string }>();
  const { data, loading } = useFetch<SingleVenda>(
    `https://data.origamid.dev/vendas/${id}`
  );

  return (
    <div>
      {loading && (
        <Loading />
      )}
      {data && (
        <>
          <div className='box mb'>
            <h1>{data.nome}</h1>
          </div>
          <div className='box mb'>
            <p>
              <b style={{ fontSize: '1.25rem' }}>Preço: </b>
              {data.preco.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
              })}
            </p>
          </div>
          <div className='box mb'>
            <h2>Detalhes</h2>
            <p>Status: {data.status}</p>
            <p>Pagamento: {data.pagamento}</p>
            <p>Id: {data.id}</p>
          </div>
        </>
      )}
    </div>
  );
};

export default Venda;