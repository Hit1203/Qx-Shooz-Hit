import React from "react";

function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-6 mt-10">
            <div classname="flex flex-col md:flex-row items-center justify-between container mx-auto px-4 ">
                <div className="information">
                    <h1>Information</h1>
                    <h3>About Us</h3>
                    <h3>Privacy Policy</h3>
                    <h3>Returns Policy</h3>
                    <h3>Shipping Policy</h3>
                    <h3>Terms & Conditions</h3>
                </div>
                <div className="Quick Links">
                    <h1>Quick Links</h1>
                    <h3>My Account</h3>
                    <h3>My Cart</h3>
                    <h3>Size Chart</h3>
                    <h3>Wishlist</h3>
                    <h3>Gift Card</h3>
                </div>
                <div className="SHOOZ">
                    <img
                        src="https://qx-shooz.myshopify.com/cdn/shop/files/logo.png?v=1731409697&width=200"
                        alt="Logo"
                    />
                    <h3>T: + (08) 9055 0269</h3>
                    <h3>E: example@example.com</h3>
                    <h3>50 Porana Place, West Casuarinas,</h3>
                    <h3>Western Australia, Australia.</h3>
                </div>
                <div className="Categories">
                    <h1>Categories</h1>
                    <h3>Athletic Footwear</h3>
                    <h3>Boots for Every Occasion</h3>
                    <h3>Luxury Leather Shoes</h3>
                    <h3>Sandals & Slides</h3>
                    <h3>Sneakerhead's Haven</h3>
                </div>
                <div className="Support">
                    <h1>Support</h1>
                    <h3>Contact Us</h3>
                    <h3>Newsletter</h3>
                    <h3>Gift Cards</h3>
                    <h3>Sign In</h3>
                    <h3>My Account</h3>
                </div>
            </div>
            <div className="copyright">
                <p>Copyright © 2024 Shooz. All rights reserved</p>
                <div className="cards">

                </div>
            </div>
        </footer>
    );
}

export default Footer;
