import React from 'react';
import ShopCheckoutModal from './ShopCheckoutModal';

export default function QuickOrderModal({ result, cartItems, onClose }) {
  return (
    <ShopCheckoutModal
      initialProductResult={result}
      cartItems={cartItems}
      onClose={onClose}
    />
  );
}
