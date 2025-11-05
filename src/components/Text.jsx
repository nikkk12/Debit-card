import React from 'react'

const Text = ({classname,children,width,heigth}) => {
  return (
    <p className={classname} style={{width:width, height:heigth}}>{children}</p>
  )
}

export default Text