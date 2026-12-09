import React, { useEffect, useState } from "react";
import offerImg from "../assets/images/DiscountOffer.png";

const OfferPopup = () => {
    const [show, setShow] = useState(false);

    // --------------------------------
    // SHOW OFFER POPUP
    // --------------------------------

    useEffect(() => {
        const alreadyShown = sessionStorage.getItem("offerPopupShown");

        if (!alreadyShown) {
            const timer = setTimeout(() => {
                setShow(true);
                sessionStorage.setItem("offerPopupShown", "true");
            }, 500);

            return () => clearTimeout(timer);
        }
    }, []);

    // --------------------------------
    // CLOSE POPUP
    // --------------------------------

    const handleClose = () => {
        setShow(false);
    };

    // --------------------------------
    // CLOSE POPUP USING ESCAPE KEY
    // --------------------------------

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                handleClose();
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);

    // --------------------------------
    // HIDE POPUP WHEN NOT REQUIRED
    // --------------------------------

    if (!show) {
        return null;
    }

    // --------------------------------
    // POPUP UI
    // --------------------------------

    return (
        <div
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6"
        >

            {/* POPUP CONTAINER */}

            <div
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label="Special discount offer"
                className="relative w-full max-w-md animate-popup"
            >

                {/* CLOSE BUTTON */}

                <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close offer popup"
                    className="absolute -top-3 -right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black text-white shadow-lg hover:bg-red-600 transition duration-200"
                >
                    ✕
                </button>

                {/* OFFER IMAGE */}

                <img
                    src={offerImg}
                    alt="Special Discount Offer"
                    className="w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
                />

            </div>
        </div>
    );
};

export default OfferPopup;