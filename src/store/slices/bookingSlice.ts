import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type SelectedTicket = {
  ticket_type_id: string;
  quantity: number;
  price: number;
};

type BookingState = {
  sessionId: string | null;
  email: string | null;
  payment_method: string | null | undefined;
  selectedTickets: SelectedTicket[];
};

const initialState: BookingState = {
  sessionId: null,
  email: null,
  payment_method: null,
  selectedTickets: [],
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setSession: (state, action: PayloadAction<string>) => {
      state.sessionId = action.payload;
    },
    setSelectedTickets: (state, action: PayloadAction<SelectedTicket[]>) => {
      state.selectedTickets = action.payload;
    },
    setEmail: (state, action: PayloadAction<string>) => {
      state.email = action.payload;
    },
    setPaymentMethod: (state, action: PayloadAction<string>) => {
      state.payment_method = action.payload;
    },
    resetBooking: () => initialState,
  },
});

export const {
  setSession,
  setSelectedTickets,
  setEmail,
  setPaymentMethod,
  resetBooking,
} = bookingSlice.actions;
export default bookingSlice.reducer;
