import React, { createContext, useContext, useReducer, useCallback } from 'react';

/**
 * CartContext — Gerenciamento de estado do carrinho de compras.
 * Usa useReducer para estado complexo e Context para compartilhar globalmente.
 */

const CartContext = createContext();

// Action types
const ACTIONS = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  TOGGLE_CART: 'TOGGLE_CART',
  CLOSE_CART: 'CLOSE_CART',
};

// Reducer
function cartReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_ITEM: {
      const { product, selectedSize, selectedColor, quantity = 1 } = action.payload;
      // Verifica se já existe com mesmo id + tamanho + cor
      const existingIndex = state.items.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedSize === selectedSize &&
          item.selectedColor === selectedColor
      );

      if (existingIndex >= 0) {
        // Incrementa quantidade
        const updatedItems = [...state.items];
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          quantity: updatedItems[existingIndex].quantity + quantity,
        };
        return { ...state, items: updatedItems };
      }

      // Novo item
      return {
        ...state,
        items: [
          ...state.items,
          {
            ...product,
            selectedSize,
            selectedColor,
            quantity,
            cartId: `${product.id}-${selectedSize}-${selectedColor}-${Date.now()}`,
          },
        ],
      };
    }

    case ACTIONS.REMOVE_ITEM:
      return {
        ...state,
        items: state.items.filter((item) => item.cartId !== action.payload),
      };

    case ACTIONS.UPDATE_QUANTITY: {
      const { cartId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((item) => item.cartId !== cartId),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.cartId === cartId ? { ...item, quantity } : item
        ),
      };
    }

    case ACTIONS.CLEAR_CART:
      return { ...state, items: [] };

    case ACTIONS.TOGGLE_CART:
      return { ...state, isOpen: !state.isOpen };

    case ACTIONS.CLOSE_CART:
      return { ...state, isOpen: false };

    default:
      return state;
  }
}

// Initial state
const initialState = {
  items: [],
  isOpen: false,
};

// Provider
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = useCallback((product, selectedSize, selectedColor, quantity = 1) => {
    dispatch({
      type: ACTIONS.ADD_ITEM,
      payload: { product, selectedSize, selectedColor, quantity },
    });
  }, []);

  const removeItem = useCallback((cartId) => {
    dispatch({ type: ACTIONS.REMOVE_ITEM, payload: cartId });
  }, []);

  const updateQuantity = useCallback((cartId, quantity) => {
    dispatch({
      type: ACTIONS.UPDATE_QUANTITY,
      payload: { cartId, quantity },
    });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: ACTIONS.CLEAR_CART });
  }, []);

  const toggleCart = useCallback(() => {
    dispatch({ type: ACTIONS.TOGGLE_CART });
  }, []);

  const closeCart = useCallback(() => {
    dispatch({ type: ACTIONS.CLOSE_CART });
  }, []);

  // Computed values
  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = state.items.reduce((sum, item) => {
    const price = item.priceDiscount || item.price;
    return sum + price * item.quantity;
  }, 0);

  const value = {
    items: state.items,
    isOpen: state.isOpen,
    totalItems,
    totalPrice,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    toggleCart,
    closeCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Hook
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export default CartContext;
