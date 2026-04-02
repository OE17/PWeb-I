import React, { useState } from 'react';
import './ProductOptions.css';

/**
 * ProductOptions Component
 * Renderiza opções de tamanho ou cor.
 * @param {Object} props
 * @param {Array} props.options - Array de strings (ex: ["39", "40"] ou ["#000", "#FFF"])
 * @param {"square"|"circle"} props.shape - Formato da opção
 * @param {"text"|"color"} props.type - Tipo de exibição
 * @param {string} props.radius - Border radius customizado
 */
export default function ProductOptions({ options = [], shape = 'square', type = 'text', radius }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const getStyle = (option) => {
    const styles = {};
    if (radius) styles.borderRadius = radius;
    if (shape === 'circle') styles.borderRadius = '50%';

    if (type === 'color') {
      styles.backgroundColor = option;
    }

    return styles;
  };

  return (
    <div className="product-options">
      {options.map((option, index) => (
        <button
          key={index}
          className={`product-options__item product-options__item--${shape} ${
            index === selectedIndex ? 'product-options__item--selected' : ''
          }`}
          style={getStyle(option)}
          onClick={() => setSelectedIndex(index)}
          aria-label={type === 'color' ? `Cor ${option}` : `Tamanho ${option}`}
          id={`option-${type}-${index}`}
        >
          {type === 'text' && <span>{option}</span>}
        </button>
      ))}
    </div>
  );
}
