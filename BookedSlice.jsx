import { createSlice } from '@reduxjs/toolkit';

export const BookingSlice = createSlice({
  name: 'bookings',
  initialState: {
    items: [],
  },
  reducers: {
    addBooking: (state, action) => {
      const { name, image, cost } = action.payload;

      const existingBooking = state.items.find(
        (item) => item.name === name
      );

      if (existingBooking) {
        existingBooking.quantity++;
      } else {
        state.items.push({
          name,
          image,
          cost,
          quantity: 1,
        });
      }
    },

    removeBooking: (state, action) => {
      state.items = state.items.filter(
        (item) => item.name !== action.payload
      );
    },

    updateBookingQuantity: (state, action) => {
      const { name, quantity } = action.payload;

      const bookingToUpdate = state.items.find(
        (item) => item.name === name
      );

      if (bookingToUpdate) {
        bookingToUpdate.quantity = quantity;
      }
    },
  },
});

export const {
  addBooking,
  removeBooking,
  updateBookingQuantity,
} = BookingSlice.actions;

export default BookingSlice.reducer;