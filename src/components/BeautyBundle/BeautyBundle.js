import React from "react";
import "./BeautyBundle.css";

export default function BeautyBundle() {
  return (
    <div className="bundle-container">
      {/* Header */}
      <div className="bundle-header">
        <h2>Beauty Bundle</h2>
        <span className="save-text">Save 10%</span>
      </div>

      {/* Products */}
      <div className="bundle-products">
        <div className="product">
          <img src="https://res.cloudinary.com/ddnpmhq8v/image/upload/v1756693935/image_hdcuao.png" alt="UMF 24+" />
          <p>UMF 20+</p>
          <select>
            <option>250g</option>
            <option>500g</option>
          </select>
        </div>

        <span className="plus">+</span>

        <div className="product">
          <img src="https://res.cloudinary.com/ddnpmhq8v/image/upload/v1756693956/image_gjhd8p.png" alt="Wooden Spoon" />
          <p>UMF 24+</p>
          <select>
            <option>250g</option>
            <option>500g</option>
          </select>
        </div>

        <span className="plus">+</span>
        <img src="https://res.cloudinary.com/ddnpmhq8v/image/upload/v1756693975/image_152_dlzdzo.png" alt="UMF 20+" />
        <div className="product">
          <p>Wooden Spoon</p>
        </div>
      </div>

      {/* Price */}
      <div className="price-section">
        <span className="old-price">$478.75 USD</span>
        <span className="new-price">$430.88 USD</span>
      </div>

      {/* Add to Cart */}
      <button className="add-btn">ADD BUNDLE TO CART</button>

      {/* Rewards */}
      <p className="rewards">
        Colourclub members earn up to <b>56</b> reward points when buying this
        item.
      </p>

      {/* Delivery Info */}
      <div className="delivery-info">
        <p>DELIVERY: Free delivery on orders over $30</p>
        <p>ESTIMATED DELIVERY DATE: Jun 9 - Jun 13</p>
        <p>
          AFTERPAY: 4 interest-free payments of $13.97 with{" "}
          <span className="afterpay">Afterpay</span>
        </p>
      </div>

      {/* UMF Scale */}
      <div className="scale">
        <p className="scale-title">UMF™ SCALE</p>
        <div className="scale-labels">
          <span>UMF™ 10+</span>
          <span>UMF™ 15+</span>
          <span>UMF™ 20+</span>
          <span className="highlight">UMF™ 24+</span>
          <span>UMF™ 26+</span>
          <span>UMF™ 28+</span>
          <span>UMF™ 30+</span>
        </div>
        <div className="progress-bar">
          <div className="progress" style={{ width: "60%" }}></div>
        </div>
      </div>

      {/* Taste Profile */}
      <div className="taste">
        <p className="scale-title">TASTE PROFILE</p>
        <div className="scale-labels">
          <span>Clean & Intense</span>
          <span>Bold & Intense</span>
        </div>
        <div className="progress-bar">
          <div className="progress" style={{ width: "50%" }}></div>
        </div>
      </div>
    </div>
  );
}
