import React from 'react';

function Item({ item, deleteItem, editItem, toggleComplete }) {
  return (
    <li className="item-row">
      <div className="item-content">
        {/* Requisito: Checkbox para controlar si está completado */}
        <input
          type="checkbox"
          checked={item.completed || false}
          onChange={() => toggleComplete(item.id)}
          className="item-checkbox"
        />
        {/* Requisito: Aplicación condicional de la clase "completed" (Tachado en CSS) */}
        <span className={`item-text ${item.completed ? 'completed' : ''}`}>
          {item.value}
        </span>
      </div>
      <div className="button-group">
        {/* Deshabilitamos el botón editar si el elemento ya está archivado/completado */}
        <button 
          onClick={() => editItem(item)} 
          className="btn-edit"
          disabled={item.completed}
        >
          Editar
        </button>
        <button onClick={() => deleteItem(item.id)} className="btn-delete">
          Eliminar
        </button>
      </div>
    </li>
  );
}

export default Item;