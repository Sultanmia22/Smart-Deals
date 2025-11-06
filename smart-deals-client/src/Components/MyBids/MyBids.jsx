import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../../AuthContent/AuthContext';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hook/useAxiosSecure';

const MyBids = () => {

    const { user } = use(AuthContext)
    const axiosSecure = useAxiosSecure()

    const [bids, setBids] = useState([])

    useEffect(() => {
        if (user?.email) {
            axiosSecure.get(`/bids?email=${user.email}`)
                .then(data => {
                    setBids(data.data)
                })
        }
    }, [user, axiosSecure])


    //! send jwt token by useEffect 
    /*        useEffect(() => {
           if (user?.email) {
               fetch(`https://smart-deals-api-server-psi.vercel.app/bids?email=${user.email}`,{
                   headers:{
                       authorization : `Bearer ${localStorage.getItem('token')}`
                   }
               })
                   .then(res => res.json())
                   .then(data => {
                       setBids(data)
   
                   })
           }
       }, [user]) */



    //Handle Delete Bid
    const handleDeleteBids = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://smart-deals-api-server-psi.vercel.app/bids/${id}`, {
                    method: 'DELETE',
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log('after delete', data)
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });

                            const remaningBids = bids.filter(bid => bid._id !== id)
                            setBids(remaningBids)
                        }
                    })


            }
        });
    }

    return (
        <div className='pt-12 max-w-[1600px] md:mx-auto'>
            <h2 className='text-center text-5xl font-bold'> My Bids <span className='text-primary'>({bids.length})</span> </h2>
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
                                        <td><button onClick={() => handleDeleteBids(bid._id)} className='btn btn-outline'>Delete</button></td>
                                    </tr>
                                )
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MyBids;