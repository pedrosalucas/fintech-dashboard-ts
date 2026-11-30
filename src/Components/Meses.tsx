import React from 'react';
import MesButton from './MesButton';

const Meses = () => {
  return (
    <div className='flex'>
      <MesButton indexMes={-3} />
      <MesButton indexMes={-2} />
      <MesButton indexMes={-1} />
      <MesButton indexMes={0} />
    </div>
  )
};

export default Meses;
