import React from 'react';

import ProductCard from '../../components/ProductCard';

const page = async () => {

  let res = await fetch("http://fakestoreapi.com/products");
  let products = await res.json();
  // console.log(products);

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4'>
      {products.map(elem => {
        return <ProductCard key={elem.id} product={elem} />
      })}
    </div>
  )
}

export default page
