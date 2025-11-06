import React from 'react';
import { Link } from 'react-router';

const ProductCard = ({ product }) => {
    // console.log(product)

    const { _id, title, price_min, price_max, email, category, created_at, image, status, location, seller_image, seller_name, condition, usage, description, seller_contact } = product;

    return (
        <div>
            <div className="card bg-base-100  shadow-sm">
                <figure className="px-5 pt-5">
                    <img
                        src={image}
                        alt="Shoes"
                        className="rounded-xl h-[300px] w-full object-cover"/>
                </figure>
                <div className="px-5 my-4">
                   <h2 className='text-xl font-bold'> {title} </h2>
                   <p className='font-semibold py-4 text-primary'> Price : ${price_max} - ${price_min} </p>
                   <div>
                    <Link to={`/productDetails/${_id}`} className='btn btn-outline border-[#632EE3] w-full'> View Details </Link>
                   </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;