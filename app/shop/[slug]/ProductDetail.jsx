"use client";

import { useState } from "react";

import { useCart } from "../../components/CartProvider";

export default function ProductDetail({ product, currency }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [message, setMessage] = useState("");
  const { addItem } = useCart();

  function addToCart() {
    if (!selectedSize) {
      setMessage("Please select a size first.");
      return;
    }

    addItem(product, selectedSize);
    setMessage(`${product.name} added in size ${selectedSize}.`);
  }

  return (
    <main className="product-container">
      <div className="product-showcase">
        <div className="image-display">
          <div className="image-container">
            <img src={product.primaryImage} alt={`${product.name} front`} />
          </div>
          <div className="image-container">
            <img src={product.secondaryImage} alt={`${product.name} alternate view`} />
          </div>
        </div>
        <div className="details-container">
          <div className="details-wrapper">
            <div className="index-text">{product.category}</div>
            <h1 className="title">{product.name}</h1>
            <div className="price">
              <span className="actual-price">{currency} {product.price}</span>
            </div>
            <p className="paragraph">{product.description}</p>
            <div className="size-list-btn" aria-label={`Select a size for ${product.name}`}>
              {product.sizes.map((size) => (
                <button
                  className={selectedSize === size ? "active" : ""}
                  key={size}
                  type="button"
                  aria-pressed={selectedSize === size}
                  onClick={() => {
                    setSelectedSize(size);
                    setMessage("");
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
            <div className="action-btn-wrapper">
              <button className="primary-btn" type="button" onClick={addToCart}>
                <span className="text-wrpr" style={{ overflow: "hidden" }}>
                  <span className="btn-text">Add to cart</span>
                </span>
                <span className="btn-icon">
                  <span aria-hidden="true">+</span>
                </span>
              </button>
              {message && <p className="cart-message" role="status">{message}</p>}
            </div>
            <div className="benifit-wrapper">
              <div className="benifits">Easy 15-day returns</div>
              <div className="benifits">Free shipping over {currency} 1999</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
