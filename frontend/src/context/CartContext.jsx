import React, {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

const CartContext = createContext(null);

// =================================
// CART PROVIDER
// =================================

export const CartProvider = ({ children }) => {

    // LOAD CART FROM LOCAL STORAGE

    const [cartItems, setCartItems] = useState(() => {

        try {
            const savedCart = localStorage.getItem("cartItems");

            return savedCart ? JSON.parse(savedCart) : {};

        } catch (error) {

            console.error("Error loading cart:", error);

            return {};

        }

    });

    // SAVE CART TO LOCAL STORAGE

    useEffect(() => {

        localStorage.setItem(
            "cartItems",
            JSON.stringify(cartItems)
        );

    }, [cartItems]);


    // =================================
    // ADD TO CART
    // =================================

    const addToCart = (item) => {

        setCartItems((prev) => ({

            ...prev,

            [item.id]: {

                ...item,

                quantity: (prev[item.id]?.quantity || 0) + 1

            }

        }));

    };


    // =================================
    // INCREASE / DECREASE QUANTITY
    // =================================

    const changeQuantity = (id, change) => {

        setCartItems((prev) => {

            const existing = prev[id];

            if (!existing) return prev;

            const newQuantity = existing.quantity + change;

            // REMOVE ITEM WHEN QUANTITY IS ZERO

            if (newQuantity <= 0) {

                const updated = { ...prev };

                delete updated[id];

                return updated;

            }

            return {

                ...prev,

                [id]: {

                    ...existing,

                    quantity: newQuantity

                }

            };

        });

    };


    // =================================
    // REMOVE ITEM FROM CART
    // =================================

    const removeFromCart = (id) => {

        setCartItems((prev) => {

            const updated = { ...prev };

            delete updated[id];

            return updated;

        });

    };


    // =================================
    // CLEAR ENTIRE CART
    // =================================

    const clearCart = () => {

        setCartItems({});

    };


    // =================================
    // CART TOTAL ITEMS
    // =================================

    const cartCount = Object.values(cartItems).reduce(

        (total, item) => total + item.quantity,

        0

    );


    // =================================
    // CART TOTAL PRICE
    // =================================

    const cartTotal = Object.values(cartItems).reduce(

        (total, item) => total + item.price * item.quantity,

        0

    );


    return (

        <CartContext.Provider

            value={{

                cartItems,

                cartCount,

                cartTotal,

                addToCart,

                changeQuantity,

                removeFromCart,

                clearCart

            }}

        >

            {children}

        </CartContext.Provider>

    );

};


// =================================
// CUSTOM CART HOOK
// =================================

export const useCart = () => {

    const context = useContext(CartContext);

    if (!context) {

        throw new Error(
            "useCart must be used inside CartProvider"
        );

    }

    return context;

};