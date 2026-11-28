import { useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../../data/menu';
import './MenuSection.css';

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [onlyVegetarian, setOnlyVegetarian] = useState(false);
  const [onlyGlutenFree, setOnlyGlutenFree] = useState(false);

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'Todos' || item.category === selectedCategory;
    const matchesVegetarian =
      !onlyVegetarian || item.dietary.includes('vegetariano');
    const matchesGlutenFree =
      !onlyGlutenFree || item.dietary.includes('sem-gluten');

    return matchesCategory && matchesVegetarian && matchesGlutenFree;
  });

  return (
    <section id="ementa" className="menu">
      <div className="container">
        <div className="menu__header">
          <p className="menu__eyebrow">Carta do Dia</p>
          <h2 className="menu__title">Ementa Clássica Italiana</h2>
          <p className="menu__subtitle">
            Explore nossas entradas, massas frescas, pratos principais e sobremesas.
          </p>
        </div>

        <div className="menu__controls">
          <div
            className="menu__categories"
            role="tablist"
            aria-label="Categorias da ementa"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`menu__tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="menu__filters">
            <button
              type="button"
              aria-pressed={onlyVegetarian}
              className={`menu__chip ${onlyVegetarian ? 'is-selected' : ''}`}
              onClick={() => setOnlyVegetarian((prev) => !prev)}
            >
              Vegetariano
            </button>
            <button
              type="button"
              aria-pressed={onlyGlutenFree}
              className={`menu__chip ${onlyGlutenFree ? 'is-selected' : ''}`}
              onClick={() => setOnlyGlutenFree((prev) => !prev)}
            >
              Sem glúten
            </button>
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="menu__empty">
            <p>Nenhum prato corresponde exatamente a essa combinação de filtros.</p>
            <button
              type="button"
              className="menu__reset"
              onClick={() => {
                setSelectedCategory('Todos');
                setOnlyVegetarian(false);
                setOnlyGlutenFree(false);
              }}
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="menu__grid">
            {filteredItems.map((item) => (
              <article key={item.id} className="dish-card">
                <div className="dish-card__top">
                  <span className="dish-card__category">{item.category}</span>
                  <strong className="dish-card__price">{item.price}</strong>
                </div>
                <h3 className="dish-card__name">{item.name}</h3>
                <p className="dish-card__description">{item.description}</p>
                {item.dietary.length > 0 && (
                  <ul className="dish-card__tags" aria-label="Restrições e características">
                    {item.dietary.map((tag) => (
                      <li key={tag} className="dish-card__tag">
                        {tag === 'sem-gluten' ? 'Sem glúten' : 'Vegetariano'}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}