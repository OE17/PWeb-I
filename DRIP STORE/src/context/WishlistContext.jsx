import React, { createContext, useContext, useReducer, useCallback } from 'react';

/**
 * WishlistContext — Gerenciamento de estado da lista de desejos.
 */

const WishlistContext = createContext();

function wishlistReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_ITEM': {
      const productId = action.payload;
      const exists = state.items.includes(productId);
      return {
        ...state,
        items: exists
          ? state.items.filter((id) => id !== productId)
          : [...state.items, productId],
      };
    }
    case 'CLEAR':
      return { ...state, items: [] };
    default:
      return state;
  }
}

export function WishlistProvider({ children }) {
  const [state, dispatch] = useReducer(wishlistReducer, { items: [] });

  const toggleItem = useCallback((productId) => {
    dispatch({ type: 'TOGGLE_ITEM', payload: productId });
  }, []);

  const isInWishlist = useCallback(
    (productId) => state.items.includes(productId),
    [state.items]
  );

  const clearWishlist = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  return (
    <WishlistContext.Provider
      value={{
        items: state.items,
        totalItems: state.items.length,
        toggleItem,
        isInWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}

export default WishlistContext;
