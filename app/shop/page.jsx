import Link from "next/link";

import { storeConfig } from "../data/store";

function CatalogCard({ product }) {
  return (
    <Link className="product-card-wrapper" style={{ width: "100%" }} href={`/shop/${product.slug}`}>
      <div className="image-wrapper">
        <img className="primary-image" src={product.primaryImage} alt={`${product.name} front`} />
        <img className="secondary-image" src={product.secondaryImage} alt={`${product.name} alternate view`} />
      </div>
      <div className="details">
        <div className="name">{product.name}</div>
        <div className="price">{storeConfig.currency} {product.price}</div>
      </div>
    </Link>
  );
}

export const metadata = {
  title: `Shop | ${storeConfig.brand}`,
  description: `Browse the ${storeConfig.brand} collection.`,
};

export default async function ShopPage({ searchParams }) {
  const params = await searchParams;
  const getParam = (value) => Array.isArray(value) ? value[0] : value;
  const category = typeof getParam(params?.category) === "string" ? getParam(params.category).replace(/\+/g, " ") : "";
  const query = typeof getParam(params?.q) === "string" ? getParam(params.q).trim() : "";
  const sort = getParam(params?.sort) || "featured";
  const filteredProducts = category
    ? storeConfig.products.filter((product) => product.category.toLowerCase() === category.toLowerCase())
    : storeConfig.products;
  const searchedProducts = query
    ? filteredProducts.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase()))
    : filteredProducts;
  const products = [...searchedProducts].sort((first, second) => {
    if (sort === "price-asc") return Number(first.price) - Number(second.price);
    if (sort === "price-desc") return Number(second.price) - Number(first.price);
    return 0;
  });

  return (
    <main className="shop-page-container">
      <div className="heading">
        <h1>{category || "Shop all"}</h1>
      </div>
      <div className="line-break" />
      <div className="products-container" id="catalog">
        <nav className="template-filters" aria-label="Product categories">
          <Link className={!category ? "template-filter active" : "template-filter"} href="/shop">All</Link>
          {storeConfig.collections.items.map((collection) => (
            <Link
              className={category.toLowerCase() === collection.title.toLowerCase() ? "template-filter active" : "template-filter"}
              href={collection.href}
              key={collection.title}
            >
              {collection.title}
            </Link>
          ))}
        </nav>
        <form className="template-search" action="/shop">
          {category && <input type="hidden" name="category" value={category} />}
          <input name="q" type="search" defaultValue={query} placeholder="Search the collection" aria-label="Search products" />
          <select name="sort" defaultValue={sort} aria-label="Sort products">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
          <button type="submit">Apply</button>
        </form>
        <div className="product-list-wrapper">
          {products.length > 0 ? (
            products.map((product) => <CatalogCard key={product.slug} product={product} />)
          ) : (
            <p className="empty-state">No products found in this collection.</p>
          )}
        </div>
      </div>
    </main>
  );
}
