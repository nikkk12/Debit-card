import React from 'react'

const Button = ({children , width , height,onClick, type}) => {
  return (
    <button type={type} onClick={onClick} style={{width:width, height:height}}>{children}</button>
  )
}

export default Button