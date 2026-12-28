import { Link, useSearchParams } from 'react-router-dom';
import { AddToBasket } from '@/features/menu/HouseMenu';
import { useCatalogue } from '@/features/menu/useCatalogue';
import { houseMenu, menuCategoryKey } from '@/data/houseMenu';
import { formatGBP } from '@/lib/money';

export function MenuPage() {
  const [search, setSearch] = useSearchParams();
  const { data, isPending, isError, refetch } = useCatalogue();
  const live = !!data?.length && !isError;
  const menu = live ? data : houseMenu.flatMap(({ name, items }) =>
    items.map((item) => ({ ...item, category: { name } })),
  );
  const availableCategories = new Set(menu.map((item) => item.category?.name || 'Other'));
  const houseCategories = houseMenu.map(({ name }) => name).filter((name) => availableCategories.delete(name));
  const categories = [...houseCategories, ...availableCategories];
  const selected = search.get('category');
  const active = categories.find((category) => menuCategoryKey(category) === selected);
  const visible = active ? [active] : categories;

  return (
    <div className="kc-shell kc-menu-page">
      <header className="kc-page-intro">
        <h1>The <em>menu.</em></h1>
        <p>House coffee, cold brews and pastries. Order ahead for collection.</p>
      </header>
      <div className="kc-menu-filters" role="group" aria-label="Menu categories">
        <button type="button" aria-pressed={!active} onClick={() => setSearch({})}>All</button>
        {categories.map((category) => (
          <button key={category} type="button" aria-pressed={active === category}
            onClick={() => setSearch({ category: menuCategoryKey(category) })}>{category}</button>
        ))}
      </div>
      {!live && (
        <div className="kc-menu-notice" role="status">
          {isPending ? 'Checking availability…' : 'Online ordering is currently unavailable. You can still browse the house menu.'}
          {!isPending && <button type="button" onClick={() => void refetch()}>Try again</button>}
        </div>
      )}
      {visible.map((category) => {
        const image = houseMenu.find(({ name }) => name === category)?.image;
        return (
          <section key={category} className="kc-menu-section" aria-labelledby={`menu-${menuCategoryKey(category)}`}>
            <header className={image ? 'kc-menu-banner' : 'kc-menu-banner kc-menu-banner-plain'}>
              {image && <img src={image} alt="" loading="lazy" />}
              <h2 id={`menu-${menuCategoryKey(category)}`}>{category}</h2>
            </header>
            <div className="kc-menu-grid">
              {menu.filter((item) => (item.category?.name || 'Other') === category).map((item) => (
                <article key={item.id} className="kc-menu-item">
                  <div>
                    <h3>{live ? <Link to={`/menu/${item.id}`}>{item.name}</Link> : item.name}</h3>
                    <p>{item.description}</p>
                  </div>
                  <div className="kc-menu-item-actions">
                    <span className="kc-price">{formatGBP(item.price)}</span>
                    {live && <AddToBasket item={item} />}
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default MenuPage;
