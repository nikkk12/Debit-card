import React from 'react'

const Input = ({classname,placeholder,width,height,onChange,value,maxLength,minLength,required}) => {
  return (
    <input 
       required={required}
        minLength={minLength}
        maxLength={maxLength}
        value={value}
        onChange={onChange} className={classname} style={
        {width:width, 
        height:height
        }}
        placeholder={placeholder}
     type="text" />
  )
}

export default Input