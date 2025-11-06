import React, { use, useEffect, useRef, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { AuthContext } from '../../AuthContent/AuthContext';
import Swal from 'sweetalert2';
import axios from 'axios';

const ProductDetails = () => {

    const { user } = use(AuthContext)

    const [bids, setBids] = useState([])

    const products = useLoaderData()
    const { _id, title, price_min, price_max, email, category, created_at, image, status, location, seller_image, seller_name, condition, usage, description, seller_contact } = products;

    // console.log(products)

    const modalRef = useRef()

    const handleModal = () => {
        modalRef.current.showModal()
    }

    //! Bid submit onclick function 
    const handleBitSubmit = (e) => {
        e.preventDefault()

        const name = e.target.name.value;
        const email = e.target.email.value;
        const bid = e.target.bid.value;

        // console.log({_id,name,email,bid})

        const newBid = {
            product: _id,
            buyer_name: name,
            buyer_email: email,
            bid_price: bid
        }

        fetch(`https://smart-deals-api-server-psi.vercel.app/bids`, {
            method: 'POST',
            headers: {
                'Content-type': 'application/json',
            },
            body: JSON.stringify(newBid)
        })
            .then(res => res.json())
            .then(data => {
                console.log('after post data', data)
                e.target.reset()
                if (data.insertedId) {
                    modalRef.current.close()
                    Swal.fire({
                        title: "Your Bid has been placed",
                        icon: "success",
                        draggable: true
                    });

                    newBid._id = data.insertedId;
                    const newBids = [...bids, newBid];
                    newBids.sort((a, b) => b.bid_price - a.bid_price)
                    setBids(newBids);
                }
            })
    }

    //Get Bids for specific users 

    useEffect(() => {

        axios.get(`https://smart-deals-api-server-psi.vercel.app/bids/${_id}`)
            .then(data => {
                setBids(data.data)
            })

    }, [_id, user])

    /*    useEffect(() => {
           fetch(`https://smart-deals-api-server-psi.vercel.app/bids/${_id}`,)
               .then(res => res.json())
               .then(data => {
                   // console.log(data)/
                   setBids(data)
               })
       }, [_id,user]) */

    return (
        <div className='md:py-10 py-5 max-w-[1600px] md:mx-auto mx-5 '>
            {/* Product details info */}
            <div className='flex flex-col md:flex-row gap-10'>
                <div className='left-div flex flex-col gap-5'>

                    <div className='image border rounded-lg border-gray-200 p-2 md:w-[700px] md:h-[500px]'>
                        <img src={image} alt="" className=' rounded-lg mx-auto md:w-[700px] md:h-[500px]' />
                    </div>

                    <div className='description bg-white shadow p-4 mt-5 md:mt-10 md:max-w-[700px]'>
                        <h2 className='text-2xl font-bold pb-5'> Product Description </h2>
                        <div className='flex items-center justify-between border-b border-gray-800 pb-3'>
                            <p className='text-primary text-[20px] font-semibold'> Condition : <span className='text-black'>{condition}</span> </p>
                            <p className='text-primary text-[20px] font-semibold'> Usage Time : <span className='text-black'>{usage}</span> </p>
                        </div>
                        <p>{description}</p>
                    </div>

                </div>

                <div className='right-div flex-1'>
                    <div className='space-y-4'>
                        <Link to='/product' className='font-bold text-[20px]'>Back to Product</Link>
                        <h2 className='text-5xl font-bold'>{title}</h2>
                        <button className='p-2 bg-purple-300 rounded-full text-purple-700'>Art and Hobbies</button>
                    </div>

                    <div className='bg-white shadow p-4 my-4 rounded-lg'>
                        <h2 className='text-2xl text-[#4CAF50] font-bold'>${price_max} - ${price_min}</h2>
                        <p>Price starts from </p>
                    </div>

                    <div className='bg-white shadow p-4 my-4 rounded-lg'>
                        <h2 className='text-2xl  font-bold'>Product Details</h2>
                        <p className='font-bold'>  Product ID: <span className='font-normal'>{_id}</span> </p>
                        <p className='font-bold'> Posted: <span className='font-normal'>{created_at}</span> </p>
                    </div>

                    <div className='bg-white shadow p-4 my-4 rounded-lg space-y-4'>
                        <h2 className='text-2xl  font-bold'>Seller Information</h2>
                        <div className='flex items-center gap-3'>
                            <div className='border border-gray-300 rounded-full w-20 h-20'> <img src="https://img.freepik.com/free-vector/smiling-young-man-illustration_1308-174669.jpg?semt=ais_hybrid&w=740&q=80" alt="" className='w-20 h-20 p-3' /> </div>
                            <div>
                                <p> Sultan Mia </p>
                                <p> sultanmia5632@gmail.com </p>
                            </div>
                        </div>
                        <div className='space-y-2'>
                            <p> <span className='font-bold'> Location:</span> {location}  </p>
                            <p> <span className='font-bold'>Contact:</span> {seller_contact} </p>
                            <p> <span className='font-bold'>Status:</span> <span className='px-3 py-1 bg-amber-200 rounded-full'>{status}</span> </p>
                        </div>
                    </div>
                    <button onClick={handleModal} className='btn btn-primary w-full'> I want Buy This Product </button>


                    <dialog ref={modalRef} class="modal">
                        <div class="modal-box">

                            <h2 className='text-center text-2xl font-bold'>Give Seller Your Offered Price</h2>

                            <div>
                                <form onSubmit={handleBitSubmit}>
                                    <fieldset className="fieldset">
                                        {/* Name field */}
                                        <label className="label">Name</label>
                                        <input defaultValue={user?.displayName} type="text" name='name' className="input" placeholder="Enter your Name" />
                                        {/* Email field */}
                                        <label className="label">Email</label>
                                        <input defaultValue={user?.email} type="email" name='email' className="input" placeholder="Enter Your Email" />

                                        {/* bid field */}
                                        <label className="label">Bid</label>
                                        <input type="text" className="input" name='bid' placeholder="Ente Your Bid" />

                                        <button type='submit' className="btn btn-neutral mt-4">Please Your Bid</button>
                                    </fieldset>
                                </form>
                            </div>

                            <div class="modal-action">
                                <form method="dialog">

                                    <button class="btn">Censel</button>
                                </form>
                            </div>
                        </div>
                    </dialog>
                </div>
            </div>

            {/* Bids data for this product id */}
            <div className='mt-10'>
                <h1 className='text-5xl font-bold '>  Bids For This Products: <span className='text-primary'>{bids.length}</span> </h1>
                <div>
                    <div className="overflow-x-auto">
                        <table className="table table-zebra">
                            {/* head */}
                            <thead>
                                <tr>
                                    <th>SL No.</th>
                                    <th>Buyer Name</th>
                                    <th>Buyer Email</th>
                                    <th>Bid Price</th>
                                    <th> Action </th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* row 1 */}
                                {
                                    bids.map((bid, index) =>
                                        <tr>
                                            <th>{index}</th>
                                            <td>{bid.buyer_name}</td>
                                            <td>{bid.buyer_email}</td>
                                            <td>{bid.bid_price}</td>
                                            <td>Pending</td>
                                        </tr>
                                    )
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;