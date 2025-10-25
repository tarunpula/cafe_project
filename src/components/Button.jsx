import React from 'react'
export default function Button({children, href='#', onClick}){
  const Tag = href ? 'a':'button'
  const props = {className:'btn', href, onClick}
  return <Tag {...props}>{children} <span aria-hidden>→</span></Tag>
}
