import React from 'react'
import { Outlet } from 'react-router-dom'

export default function MainLayouts() {
  return (
    <div>
        <div>
            navbar
        </div>

        <Outlet></Outlet>
        
        <div>
            Footer
        </div>
    </div>
  )
}
