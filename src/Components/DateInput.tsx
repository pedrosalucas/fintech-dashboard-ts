import React from 'react'

type TDateInput = React.ComponentProps<'input'> & {
  label: string;
  displayLabel: string;
};

const DateInput = (
  { label, displayLabel, ...props }: TDateInput
) => {
  const defaultStyle: React.CSSProperties = {
    fontSize: '1rem',
    color: 'var(--color-2)',
    padding: 'var(--gap-s) .75rem',
    backgroundColor: 'var(--color-4)',
    borderRadius: 'var(--gap)'
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: 'var(--gap-s)',
    fontWeight: '600',
    ...defaultStyle
  };

  const inputStyle: React.CSSProperties = {
    border: 'none',
    fontFamily: 'monospace',
    ...defaultStyle
  };

  return (
    <div>
      <label
        style={labelStyle}
        htmlFor={label}
      >
          {displayLabel}
      </label>
      <input
        id={label}
        name={label}
        style={inputStyle}
        type='date'
        {...props}
      />
    </div>
  )
}

export default DateInput