import React, { useEffect, useState } from 'react'
import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { IoMdLogIn } from "react-icons/io";
import { Link } from 'react-router-dom';


function Header() {
   

  return (
    <div>
   <Navbar fluid  className='!bg-blue-900 p-2'>
      <NavbarBrand href="https://flowbite-react.com">
        <img src="https://static.vecteezy.com/system/resources/thumbnails/019/900/123/small_2x/old-book-watercolor-illustration-png.png" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        <span className="self-center whitespace-nowrap text-3xl font-semibold !text-amber-50 ">E-Cart</span>
      </NavbarBrand>
      <div className='flex gap-10 text-xl !text-amber-50 md:order-1 '>
        <h4>Home</h4> 
      <Link to={'/products'}> <h4>Products</h4>   </Link>  
        <h4>About </h4>
          </div>
      <div className="flex md:order-2">
        

  <Link to='/login'>
        <Button className='p-5 text-xl !bg-amber-100 text-amber-950'>Login <IoMdLogIn className='text-4xl ms-3'/></Button>

</Link>
       
      </div>
    
    </Navbar>  </div>
  )
}

export default Header
