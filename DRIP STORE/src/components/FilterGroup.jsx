import React from 'react';
import './FilterGroup.css';

/**
 * FilterGroup Component
 * Lista de inputs (checkbox/radio) com título.
 * Agora recebe selected e onChange do componente pai para controle externo.
 * @param {Object} props
 * @param {string} props.title - Título do grupo de filtros
 * @param {"checkbox"|"radio"} props.inputType - Tipo de input
 * @param {Array} props.options - Array de {text, value}
 * @param {Array} props.selected - Array de valores selecionados
 * @param {Function} props.onChange - Callback (value) => void
 */
export default function FilterGroup({ title, inputType = 'checkbox', options = [], selected = [], onChange }) {
  const groupName = `filter-${title.toLowerCase().replace(/\s/g, '-')}`;

  const handleChange = (value) => {
    if (onChange) {
      onChange(value);
    }
  };

  return (
    <div className="filter-group">
      <h4 className="filter-group__title">{title}</h4>
      <div className="filter-group__options">
        {options.map((option, index) => (
          <label key={index} className="filter-group__option">
            <input
              type={inputType}
              name={groupName}
              value={option.value}
              checked={selected.includes(option.value)}
              onChange={() => handleChange(option.value)}
              className="filter-group__input"
              id={`${groupName}-${option.value}`}
            />
            <span className="filter-group__checkmark"></span>
            <span className="filter-group__label">{option.text}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
