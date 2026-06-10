import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './App.css';

function CartItem({ onContinueShopping }) {
  const selectedCars = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    return selectedCars.reduce(
      (total, car) => total + car.cost * car.quantity,
      0
    );
  };

  const handleIncrement = (car) => {
    dispatch(
      updateQuantity({
        name: car.name,
        quantity: car.quantity + 1,
      })
    );
  };

  const handleDecrement = (car) => {
    if (car.quantity > 1) {
      dispatch(
        updateQuantity({
          name: car.name,
          quantity: car.quantity - 1,
        })
      );
    } else {
      dispatch(removeItem(car.name));
    }
  };

  const handleRemove = (car) => {
    dispatch(removeItem(car.name));
  };

  return (
    <div className="cart-container" style={{ padding: '20px' }}>
      <h2>Your Selected Cars</h2>
      <h3>Total Estimated Value: ${calculateTotalAmount()}</h3>

      <div>
        {selectedCars.map((car) => (
          <div
            key={car.name}
            className="cart-item"
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '20px',
              borderBottom: '1px solid #ccc',
              paddingBottom: '10px',
            }}
          >
            <img
              src={car.image}
              alt={car.name}
              style={{
                width: '150px',
                height: '100px',
                objectFit: 'cover',
                marginRight: '20px',
              }}
            />

            <div>
              <h4>{car.name}</h4>
              <p>Price: ${car.cost}</p>
              <p>Booking Value: ${car.cost * car.quantity}</p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <button onClick={() => handleDecrement(car)}>-</button>
                <span>{car.quantity}</span>
                <button onClick={() => handleIncrement(car)}>+</button>
              </div>

              <button
                onClick={() => handleRemove(car)}
                style={{
                  marginTop: '10px',
                  backgroundColor: 'red',
                  color: 'white',
                }}
              >
                Remove Car
              </button>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: '20px',
          display: 'flex',
          gap: '20px',
        }}
      >
        <button onClick={onContinueShopping}>
          Continue Browsing
        </button>

        <button
          onClick={() =>
            alert('Booking functionality coming soon!')
          }
        >
          Proceed to Booking
        </button>
      </div>
    </div>
  );
}

export default CartItem;