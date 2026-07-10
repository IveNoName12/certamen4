import React, { useState, useEffect } from 'react';

function Form({ addOrUpdateItem, itemToEdit }) {
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    if (itemToEdit) {
      setInputValue(itemToEdit.value);
    } else {
      setInputValue("");
    }
  }, [itemToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Requisito Commit 2: Validación de espacios en blanco y alerta de aviso
    if (!inputValue.trim()) {
      alert("⚠️ Error: No puedes agregar un elemento vacío o compuesto únicamente de espacios.");
      return; 
    }

    addOrUpdateItem(inputValue.trim());
    setInputValue("");
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="form-input"
        placeholder="Escribe un elemento..."
      />
      <button type="submit" className="btn-submit">
        {itemToEdit ? 'Actualizar' : 'Agregar'}
      </button>
    </form>
  );
}

export default Form;
