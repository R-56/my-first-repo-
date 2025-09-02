import React from 'react';
import axios from 'axios';

function Donate() {
    const handlePayment = async () => {
        const order = await axios.post('/create-order');
        const options = {
            key: 'YOUR_RAZORPAY_KEY',
            amount: order.data.amount,
            currency: 'INR',
            name: 'Disaster Relief Fund',
            description: 'Donate to disaster relief',
            handler: function (response) {
                console.log(response.razorpay_payment_id);
                // Handle payment confirmation
            },
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    return <button onClick={handlePayment}>Donate Now</button>;
}

export default Donate;
