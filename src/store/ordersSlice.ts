import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Order, mockOrders } from '@/data/mockData';

interface OrdersState {
  orders: Order[];
}

const savedOrders = localStorage.getItem('smile_orders');

const initialState: OrdersState = {
  orders: savedOrders ? JSON.parse(savedOrders) : mockOrders,
};

const saveOrders = (orders: Order[]) => {
  localStorage.setItem('smile_orders', JSON.stringify(orders));
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    addOrder(state, action: PayloadAction<Order>) {
      state.orders.unshift(action.payload);
      saveOrders(state.orders);
    },
  },
});

export const { addOrder } = ordersSlice.actions;
export default ordersSlice.reducer;
