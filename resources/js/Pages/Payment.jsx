import { useState } from 'react';
import { useRouter } from 'next/router';
import axios from "axios";

const Payment = () => {
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvv, setCvv] = useState('');
    const router = useRouter();

    const handlePayment = async () => {
        const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
        if (cartItems.length === 0) return alert('Cart is empty');

        try {
            await axios.post('/orders/store', { items: cartItems });
            alert('Payment successful! Order created.');
            localStorage.removeItem('cart'); // Clear cart
            router.push('/order-success');
        } catch (error) {
            alert('Payment failed: ' + error.message);
        }
    };

    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
            <h2 className="text-xl font-bold mb-4">Enter Payment Details</h2>
            <input type="text" placeholder="Card Number" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} className="w-full border p-2 mb-2" />
            <input type="text" placeholder="Expiry Date (MM/YY)" value={expiry} onChange={(e) => setExpiry(e.target.value)} className="w-full border p-2 mb-2" />
            <input type="text" placeholder="CVV" value={cvv} onChange={(e) => setCvv(e.target.value)} className="w-full border p-2 mb-4" />
            <button onClick={handlePayment} className="w-full bg-green-600 text-white py-2 rounded">Pay Now</button>
        </div>
    );
};

export default Payment;
