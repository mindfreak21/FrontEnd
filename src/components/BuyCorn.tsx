import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { buyCorn } from '../services/api';

export default function BuyCorn() {
  const [quantity, setQuantity] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleBuy = async () => {
    setLoading(true);
    try {
      const response = await buyCorn();
      
      if (response.success) {
        setQuantity(prev => prev + 1);

        Swal.fire({
          title: 'Purchased!',
          text: 'Your corn is ready 🌽',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false
        });
      }
    } catch (err: any) {
      const message = err.response?.status === 429 
        ? "Policy: Only 1 corn per minute allowed." 
        : "There was a problem with the transaction.";
        
      Swal.fire('Attention', message, 'warning');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="buy-corn-container">
      <h2>Shopping Panel</h2>
      
      <div className="stats-card">
        <p>Total corn items: <span className="count">{quantity}</span></p> 
      </div>

      <button 
        onClick={handleBuy} 
        disabled={loading}
        className="buy-button"
      >
        {loading ? 'Processing...' : 'Buy 1 Corn 🌽'}
      </button>
    </div>
  );
}