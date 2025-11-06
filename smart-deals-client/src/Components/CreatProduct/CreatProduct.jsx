
import axios from 'axios';
import React from 'react';
import useAuth from '../../Hook/useAuth';
import useAxios from '../../Hook/useAxios';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hook/useAxiosSecure';



const CreatProduct = () => {

    const { user } = useAuth();

  const axiosSecure = useAxiosSecure()

    const handleCreatProduct = e => {
        e.preventDefault()

        const title = e.target.name.value;
        const image = e.target.photoURL.value;
        const price_min = e.target.min_price.value;
        const price_max = e.target.max_price.value;

        console.log({ title, image, price_min, price_max })

        const newProduct = { title, image, price_min, price_max, email: user.email, seller_name: user.displayName }

       axiosSecure.post('/products', newProduct)
            .then(data => {
                console.log(data.data)
                if (data.insertedId) {
                    Swal.fire({
                        title: "Your Bid has been placed",
                        icon: "success",
                        draggable: true
                    });
                }
            })

    }


    return (
        <div className='flex flex-col min-h-screen items-center justify-center'>
            <h2 className='text-5xl font-bold py-10'> Creat Your Products & Contribute Us </h2>
            <div className='lg:w-2/8 mx-auto border-2 border-gray-400 rounded-lg p-6'>
                <form onSubmit={handleCreatProduct}>
                    <fieldset className="fieldset">
                        {/* Name */}
                        <label className="label text-[16px]">Name</label>
                        <input type="text" className="input w-full rounded-full" placeholder="Name" name='name' />
                        {/* PHOTO URL */}
                        <label className="label text-[16px]">Photo URL</label>
                        <input type="text" className="input w-full rounded-full" placeholder="Photo URL" name='photoURL' />

                        {/* Min Price*/}
                        <label className="label text-[16px]">Min Price</label>
                        <input type="text" className="input w-full rounded-full" placeholder="Min Price" name='min_price' />

                        {/* Max Price*/}
                        <label className="label text-[16px]">Max Price</label>
                        <input type="text" className="input w-full rounded-full" placeholder="Max Price" name='max_price' />

                        <button className="btn btn-neutral mt-4">Creat A Product</button>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default CreatProduct;