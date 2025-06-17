"use client"
import React from 'react'
import HomePage from '../service/home/Hero';

interface Props {
    
}

 const page = (props: Props) => {
    return (
      <div>
        <head>
          <link rel="icon" href="/company.png" />
        </head>
        <HomePage />
      </div>
    );
}

export default page;