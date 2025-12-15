import React from 'react';

const ShippingAddress = ({ address, setAddress }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Shipping Address</h2>
      <textarea
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className="w-full border p-2 rounded mb-4"
        rows="4"
      ></textarea>
    </div>
  );
};

export default ShippingAddress;
