import React from 'react';

const PaymentMethod = ({ paymentMethod, setPaymentMethod }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Payment Method</h2>
      <select
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
        className="w-full border p-2 rounded mb-4"
      >
        <option value="credit_card">Credit Card</option>
        <option value="paypal">PayPal</option>
        <option value="bank_transfer">Bank Transfer</option>
      </select>
    </div>
  );
};

export default PaymentMethod;
