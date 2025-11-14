import React from 'react'

const ProductCard = ({image, title, price}) => {
    return (
        <div class="product-card">
            <img  src={image} width="100%" />
            <div class="product-title">
                {title}
            </div>
            <div class="product-price">
                {price}
            </div>
            <button class="add-to-cart">
                Add To Cart
            </button>
        </div>
    )
}

export default ProductCard
