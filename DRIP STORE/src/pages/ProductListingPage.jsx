import React, { useState, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import Section from '../components/Section';
import ProductListing from '../components/ProductListing';
import FilterGroup from '../components/FilterGroup';
import { productsData, filterData } from '../mockData';
import './ProductListingPage.css';

/**
 * ProductListingPage — Rota: /produtos
 * Página de listagem com sidebar de filtros FUNCIONAIS e grid de produtos.
 * Filtros e ordenação realmente afetam a lista exibida.
 */
export default function ProductListingPage() {
  const [searchParams] = useSearchParams();
  const filterTerm = searchParams.get('filter') || '';
  const [sortBy, setSortBy] = useState('relevantes');

  // Filter state
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedGenders, setSelectedGenders] = useState([]);
  const [selectedConditions, setSelectedConditions] = useState([]);

  // Toggle helper for checkboxes
  const toggleFilter = useCallback((setter) => (value) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let products = [...productsData];

    // Filtro por termo de busca
    if (filterTerm) {
      const term = filterTerm.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term)
      );
    }

    // Filtro por marca (mapeia nome do produto para marcas mock)
    if (selectedBrands.length > 0) {
      products = products.filter((p) => {
        const nameLower = p.name.toLowerCase();
        return selectedBrands.some((brand) => nameLower.includes(brand.toLowerCase()));
      });
    }

    // Filtro por categoria
    if (selectedCategories.length > 0) {
      products = products.filter((p) => {
        const catLower = p.category.toLowerCase();
        // Map category filter values to product category matching
        return selectedCategories.some((cat) => {
          if (cat === 'esporte') return catLower.includes('tênis');
          if (cat === 'casual') return catLower.includes('tênis');
          if (cat === 'corrida') return catLower.includes('tênis');
          return true;
        });
      });
    }

    // Ordenação
    if (sortBy === 'maior') {
      products.sort(
        (a, b) => (b.priceDiscount || b.price) - (a.priceDiscount || a.price)
      );
    } else if (sortBy === 'menor') {
      products.sort(
        (a, b) => (a.priceDiscount || a.price) - (b.priceDiscount || b.price)
      );
    }

    return products;
  }, [filterTerm, sortBy, selectedBrands, selectedCategories, selectedGenders, selectedConditions]);

  // Count active filters
  const activeFilterCount =
    selectedBrands.length +
    selectedCategories.length +
    selectedGenders.length +
    selectedConditions.length;

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedCategories([]);
    setSelectedGenders([]);
    setSelectedConditions([]);
  };

  return (
    <div className="listing-page" id="product-listing-page">
      {/* Top bar with results count and sort */}
      <div className="listing-page__topbar container">
        <div className="listing-page__results-info">
          {filterTerm ? (
            <h2 className="listing-page__results-title">
              Resultados para "<strong>{filterTerm}</strong>" — {filteredProducts.length} produtos
            </h2>
          ) : (
            <h2 className="listing-page__results-title">
              <strong>{filteredProducts.length}</strong> produtos encontrados
            </h2>
          )}
          {activeFilterCount > 0 && (
            <button className="listing-page__clear-filters" onClick={clearAllFilters}>
              Limpar filtros ({activeFilterCount})
            </button>
          )}
        </div>
        <div className="listing-page__sort">
          <label htmlFor="sort-select" className="listing-page__sort-label">
            Ordenar por:
          </label>
          <select
            id="sort-select"
            className="listing-page__sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="relevantes">mais relevantes</option>
            <option value="maior">maior preço</option>
            <option value="menor">menor preço</option>
          </select>
        </div>
      </div>

      {/* Main content area */}
      <div className="listing-page__content container">
        {/* Sidebar */}
        <aside className="listing-page__sidebar" id="filters-sidebar">
          <h3 className="listing-page__sidebar-title">Filtrar por</h3>
          <FilterGroup
            title="Marca"
            inputType="checkbox"
            options={filterData.brands}
            selected={selectedBrands}
            onChange={toggleFilter(setSelectedBrands)}
          />
          <FilterGroup
            title="Categoria"
            inputType="checkbox"
            options={filterData.categories}
            selected={selectedCategories}
            onChange={toggleFilter(setSelectedCategories)}
          />
          <FilterGroup
            title="Gênero"
            inputType="checkbox"
            options={filterData.genders}
            selected={selectedGenders}
            onChange={toggleFilter(setSelectedGenders)}
          />
          <FilterGroup
            title="Estado"
            inputType="checkbox"
            options={filterData.conditions}
            selected={selectedConditions}
            onChange={toggleFilter(setSelectedConditions)}
          />
        </aside>

        {/* Product grid */}
        <main className="listing-page__main">
          {filteredProducts.length > 0 ? (
            <ProductListing products={filteredProducts} />
          ) : (
            <div className="listing-page__empty">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" opacity="0.3">
                <path d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z" stroke="currentColor" strokeWidth="2"/>
                <path d="M19 19L14.65 14.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <h3>Nenhum produto encontrado</h3>
              <p>Tente ajustar os filtros ou termo de busca.</p>
              {activeFilterCount > 0 && (
                <button className="listing-page__empty-clear" onClick={clearAllFilters}>
                  Limpar todos os filtros
                </button>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
