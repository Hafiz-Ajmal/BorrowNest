
import {
  createContext,
  useContext,
  useState,
} from 'react';

import initialItems from '@/data/items';

const ItemsContext = createContext(null);

export function ItemsProvider({ children }) {
  const [items, setItems] = useState(initialItems);

  // Add a new item.
  function addItem(itemDetails) {
    const newItem = {
      id: `ITEM-${Date.now()}`,
      status: 'Available',
      ...itemDetails,
    };

    setItems((previousItems) => [
      newItem,
      ...previousItems,
    ]);

    return newItem;
  }

  // Update an existing item.
  function updateItem(itemId, updatedDetails) {
    setItems((previousItems) =>
      previousItems.map((item) =>
        item.id === itemId
          ? {
              ...item,
              ...updatedDetails,
              id: item.id,
            }
          : item
      )
    );
  }

  // Delete an item.
  function deleteItem(itemId) {
    setItems((previousItems) =>
      previousItems.filter(
        (item) => item.id !== itemId
      )
    );
  }

  return (
    <ItemsContext.Provider
      value={{
        items,
        addItem,
        updateItem,
        deleteItem,
      }}
    >
      {children}
    </ItemsContext.Provider>
  );
}

export function useItems() {
  const context = useContext(ItemsContext);

  if (!context) {
    throw new Error(
      'useItems must be used inside ItemsProvider'
    );
  }

  return context;
}
