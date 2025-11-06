import React, { use } from 'react';
import ProductCard from '../../ProductCard.jsx/ProductCard';

const LatestProducts = ({ latestPromiseProduct }) => {

    const latestProduct = use(latestPromiseProduct)

    // console.log(latestProduct)

    return (
        <div className='mt-10'>
            <h2 className='text-center text-4xl font-bold pb-5'> Recent <span className='text-primary'> Products</span> </h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1600px] mx-auto'>
                {
                    latestProduct.map(product => <ProductCard key={product._id} product={product} />)
                }
            </div>
        </div>
    );
};

export default LatestProducts;