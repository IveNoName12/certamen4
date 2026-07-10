import React, { useState, useEffect } from 'react';
import Form from './components/Form';
import List from './components/List';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [itemToEdit, setItemToEdit] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); // Requisito: Estado para la búsqueda

  // Cargar datos de LocalStorage al iniciar
  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem('items')) || [];
    setItems(storedItems);
  }, []);

  // Guardar en LocalStorage cada vez que cambien los items
  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(items));
  }, [items]);

  const addOrUpdateItem = (value) => {
    if (itemToEdit) {
      setItems(items.map(item => 
        item.id === itemToEdit.id ? { ...item, value } : item
      ));
      setItemToEdit(null);
    } else {
      // Requisito: Se inicializa con completed en false
      setItems([...items, { id: Date.now(), value, completed: false }]);
    }
  };

  const deleteItem = (id) => {
    const confirmDelete = window.confirm("¿Estás seguro de que deseas eliminar este elemento?");
    if (confirmDelete) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const editItem = (item) => {
    setItemToEdit(item);
  };

  // Requisito: Alternar el estado completado de un elemento
  const toggleComplete = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  // Requisito: Eliminar la totalidad de elementos del LocalStorage y Estado
  const clearAllItems = () => {
    const confirmClear = window.confirm("¿Estás seguro de que deseas eliminar TODOS los elementos de la lista?");
    if (confirmClear) {
      setItems([]);
    }
  };

  const filteredItems = items.filter(item =>
    item.value.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <h1>CRUD con LocalStorage</h1>
      
      {/* Requisito: Buscador en tiempo real */}
      <input
        type="text"
        placeholder="Buscar elemento..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p className="item-counter">Total de elementos: {items.length}</p>
      </div>

      <Form
        addOrUpdateItem={addOrUpdateItem}
        itemToEdit={itemToEdit}
      />

      <List 
        items={filteredItems} // Pasamos la lista filtrada
        deleteItem={deleteItem} 
        editItem={editItem} 
        toggleComplete={toggleComplete} // Requisito: propagación del completado
      />

      {items.length > 0 && (
        <button onClick={clearAllItems} className="btn-clear-all">
          Borrar Todo
        </button>
      )}
    </div>
  );
}

export default App;