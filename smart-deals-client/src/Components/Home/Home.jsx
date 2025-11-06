import React from 'react';
import Banner from '../Banner/Banner';
import LatestProducts from '../LatestProduct/LatestProducts';

const latestPromiseProduct = fetch(`http://localhost:4008/latest-product`)
.then(res => res.json())

const Home = () => {
    return (
        <div>
            <Banner/>
            <LatestProducts latestPromiseProduct={latestPromiseProduct} />
        </div>
    );
};

export default Home;