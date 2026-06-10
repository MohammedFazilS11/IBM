import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addBooking } from './BookingSlice';
import CartItem from './CartItem';
import './App.css';

function ProductList() {
  const dispatch = useDispatch();
  const bookingItems = useSelector((state) => state.bookings.items);
  const [showBookings, setShowBookings] = useState(false);

  const totalBookings = bookingItems.length;

  const carsArray = [
    // Renault
    {
      category: "Renault",
      name: "Renault Kwid",
      cost: 550000,
      image: "https://via.placeholder.com/250"
    },
    {
      category: "Renault",
      name: "Renault Kiger",
      cost: 650000,
      image: "https://via.placeholder.com/250"
    },
    {
      category: "Renault",
      name: "Renault Triber",
      cost: 700000,
      image: "https://via.placeholder.com/250"
    },

    // Hyundai
    {
      category: "Hyundai",
      name: "Hyundai i20",
      cost: 750000,
      image: "https://via.placeholder.com/250"
    },
    {
      category: "Hyundai",
      name: "Hyundai Creta",
      cost: 1100000,
      image: "https://via.placeholder.com/250"
    },
    {
      category: "Hyundai",
      name: "Hyundai Venue",
      cost: 900000,
      image: "https://via.placeholder.com/250"
    },

    // Tata
    {
      category: "Tata",
      name: "Tata Punch",
      cost: 650000,
      image: "https://via.placeholder.com/250"
    },
    {
      category: "Tata",
      name: "Tata Nexon",
      cost: 850000,
      image: "https://via.placeholder.com/250"
    },
    {
      category: "Tata",
      name: "Tata Harrier",
      cost: 1500000,
      image: "https://via.placeholder.com/250"
    }
  ];

  const handleBookCar = (car) => {
    dispatch(addBooking(car));
  };

  const isBooked = (carName) => {
    return bookingItems.some((item) => item.name === carName);
  };

  return (
    <div>
      <nav className="navbar">
        <div
          onClick={() => window.location.reload()}
          style={{ cursor: 'pointer' }}
        >
          <h2>AutoWheelz</h2>
        </div>

        <div>
          <button onClick={() => setShowBookings(false)}>
            Cars
          </button>

          <button onClick={() => setShowBookings(true)}>
            Bookings ({totalBookings})
          </button>
        </div>
      </nav>

      {showBookings ? (
        <CartItem
          onContinueShopping={() => setShowBookings(false)}
        />
      ) : (
        <div className="product-grid">
          {["Renault", "Hyundai", "Tata"].map((category) => (
            <div
              key={category}
              style={{ width: '100%' }}
            >
              <h2>{category}</h2>

              <div className="product-grid">
                {carsArray
                  .filter((car) => car.category === category)
                  .map((car) => (
                    <div
                      className="product-card"
                      key={car.name}
                    >
                      <img
                        src={car.image}
                        alt={car.name}
                      />

                      <h3>{car.name}</h3>

                      <p>
                        ₹{car.cost.toLocaleString()}
                      </p>

                      <button
                        onClick={() => handleBookCar(car)}
                        disabled={isBooked(car.name)}
                      >
                        {isBooked(car.name)
                          ? "Booked"
                          : "Book Now"}
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;