import React from 'react'
import DateInput from './DateInput'
import { DataContext } from '../context/DataContext'

const DateRange = () => {
  const { inicio, setInicio, final, setFinal } = React.useContext(DataContext);

  return (
    <form
     onSubmit={(e) => e.preventDefault()}
     className='box flex'
    >
      <DateInput
        label='inicio'
        displayLabel='Início'
        value={inicio}
        onChange={({target}) => setInicio(target.value)}
      />
      <DateInput
        label='final'
        displayLabel='Final'
        value={final}
        onChange={({target}) => setFinal(target.value)}
      />
    </form>
  )
}

export default DateRange;
