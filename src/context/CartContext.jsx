import { createContext, useContext, useReducer } from 'react';

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const item = action.payload;
      const existing = state.find((i) => i.id === item.id);
      if (existing) {
        return state.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + (action.quantity ?? 1) } : i
        );
      }
      return [...state, { ...item, quantity: action.quantity ?? 1 }];
    }
    case 'REMOVE':
      return state.filter((i) => i.id !== action.payload);
    case 'SET_QUANTITY': {
      const { id, quantity } = action.payload;
      if (quantity < 1) return state.filter((i) => i.id !== id);
      return state.map((i) =>
        i.id === id ? { ...i, quantity } : i
      );
    }
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const addToCart = (product, quantity = 1) => {
    dispatch({ type: 'ADD', payload: product, quantity });
  };

  const removeFromCart = (id) => {
    dispatch({ type: 'REMOVE', payload: id });
  };

  const updateQuantity = (id, quantity) => {
    dispatch({ type: 'SET_QUANTITY', payload: { id, quantity } });
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, totalPrice, cartCount }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
