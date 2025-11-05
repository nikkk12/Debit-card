import React from 'react'

const Container = ({children,className,width,height,bgColor,bordered,display}) => {
  return (
    <div className={className} style={
        {width:width, 
        height:height, 
        backgroundColor:bgColor,
        display:display,
        borderRadius: bordered}}>{children}</div>
  )
}

export default Container