import React from 'react'
import { DataContext } from '../context/DataContext';

function nomeMes(index: number) {
  const date = new Date();
  date.setMonth(date.getMonth() + index);
  const nome = new Intl.DateTimeFormat('pt-BR', {month: 'long'}).format(date);
  return nome;
};

function formatDate(currentDate: Date) {
    const ano = currentDate.getFullYear();
    const mes = String(currentDate.getMonth() + 1).padStart(2, '0');
    const dia = String(currentDate.getDate()).padStart(2, '0');
    
    return `${ano}-${mes}-${dia}`;
};

const MesButton = ({
  indexMes
}: {
  indexMes: number
}) => {
  const { setInicio, setFinal } = React.useContext(DataContext);
  const nome = nomeMes(indexMes);

  const buttonStyle: React.CSSProperties = {
    padding: 'var(--gap) var(--gap-s)',
    backgroundColor: 'var(--color-3)',
    border: 'none',
    borderRadius: 'var(--gap)',
    color: 'var(--color-2)',
    fontWeight: '600',
    textTransform: 'capitalize'
  };

  const setMes = () => {
    const date = new Date();
    date.setMonth(date.getMonth() + indexMes);

    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);

    setInicio(formatDate(firstDay));
    setFinal(formatDate(lastDay));
  };

  return (
    <button style={buttonStyle} onClick={() => setMes()}>
      {nomeMes(indexMes)}
    </button>
  )
}

export default MesButton