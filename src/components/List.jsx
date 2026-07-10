import React from 'react';
import Item from './Item';

function List({ items, deleteItem, editItem }) {
  if (items.length === 0) {
    return (
      <p style={{ textAlign: 'center', color: '#94a3b8', marginTop: '20px' }}>
        No hay elementos en la lista.
      </p>
    );
  }

  return (
    <ul className="item-list">
      {items.map((item) => (
        <Item
          key={item.id}
          item={item}
          deleteItem={deleteItem}
          editItem={editItem}
        />
      ))}
    </ul>
  );
}

export default List;
