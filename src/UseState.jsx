import { useState } from "react";
import mouseImage from "./assets/products/mouse.png"
import keyboardImage from "./assets/products/keyboard.png"
import headsetImage from "./assets/products/headset.png"


const products = [
    {
        id: 1,
        name: "Wireless Mouse",
        price: 499,
        image: mouseImage,
        description: "Compact wireless mouse designed for everyday productivity."
    },
    {
        id: 2,
        name: "Mechanical Keyboard",
        price: 1299,
        image: keyboardImage,
        description: "Mechanical keyboard designed for comfortable and responsive typing."
    },
    {
        id: 3,
        name: "Gaming Headset",
        price: 899,
        image: headsetImage,
        description: "Comfortable gaming headset with a built-in microphone."
    }
];

function formatCurrency(amount) {
    return amount.toLocaleString("en-PH", {
        style: "currency",
        currency: "PHP"
    })
}

function UseState() {
    const [quantity, setQuantity] = useState(1);
    const [selectedProduct, setSelectedProduct] = useState(1);
    const [includeDelivery, setIncludeDelivery] = useState(false);
    const [isOrderConfirmed, setIsOrderConfirmed] = useState(false);

    const product = products.find(
        (item) => item.id === selectedProduct
    );
    
    const subtotal = product.price * quantity;
    const deliveryFee = includeDelivery ? 80 : 0;
    const total = subtotal + deliveryFee;

    function confirmOrder() {
        setIsOrderConfirmed(true);
    }

    function resetOrder() {
        setQuantity(1);
        setSelectedProduct(1);
        setIncludeDelivery(false);
        setIsOrderConfirmed(false);
    }

    return (
        <div className="order-card">
            <h1>Product Order</h1>

            <div className="product-selection">
                <label htmlFor="product">Select Product</label>
        
                <select id="product" value={selectedProduct} onChange={(event) =>
                    setSelectedProduct(Number(event.target.value))
                    } disabled={isOrderConfirmed}>
            
                    {products.map((item) => (
                    <option key={item.id} value={item.id}> {item.name}</option>
                    ))}
                </select>
            </div>

            <div className="quantity-control">
                <label>Quantity:</label>
                <button type="button" onClick={() => 
                    setQuantity(prev => Math.max(1, prev - 1))} disabled={quantity <= 1 || isOrderConfirmed}>
                    -
                </button>

                <span>{quantity}</span>

                <button type="button" onClick={() => 
                    setQuantity(prev => prev + 1)} disabled={isOrderConfirmed}>
                    +
                </button>
            </div>

            <div className="products-info">
                <img className="product-image" src={product.image} alt={product.name} />
                
                <h2>{product.name}</h2>

                <p className="product-description">
                    {product.description}
                </p>

                <p className="product-price">
                    ₱{product.price.toFixed(2)}
                </p>
            </div>

            <div className="delivery-option">
                <label>
                    <input type="checkbox" checked={includeDelivery} onChange={(event) => 
                        setIncludeDelivery(event.target.checked)
                    } disabled={isOrderConfirmed}
                    />

                    Include Delivery (+₱80.00)
                </label>
            </div>

            <div className="order-summary">
                <h2>Order Summary</h2>

                <div className="summary-row">
                    <span>Unit Price</span>
                    <span>{formatCurrency(product.price)}</span>
                </div>

                <div className="summary-row">
                    <span>Quantity</span>
                    <span>{quantity}</span>
                </div>

                <div className="summary-row">
                    <span>Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                </div>

                <div className="summary-row">
                    <span>Delivery Fee</span>
                    <span>{formatCurrency(deliveryFee)}</span>
                </div>

                <div className="summary-total">
                    <span>Total Amount</span>
                    <strong>{formatCurrency(total)}</strong>
                </div>

                <div className="order-actions">
                    <button type="button" className="confirm-button"
                    onClick={confirmOrder} disabled={isOrderConfirmed}>

                        {isOrderConfirmed ? "Order Confirmed" : "Confirm Order"}

                    </button>

                    {isOrderConfirmed && (
                        <div className="confirmation-message">
                            <h3>Order Successfully Confirmed!</h3>
                            <p>Product: {product.name}</p>
                            <p>Quantity: {quantity}</p>
                            <p>Total Amount: ₱{total.toFixed(2)}</p>
                        </div>
                    )}

                    <button type="button" className="reset-button" 
                    onClick={resetOrder}>
                        Reset Order
                    </button>

                </div>

            </div>

        </div>
    );
}

export default UseState;