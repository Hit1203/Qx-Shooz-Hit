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
            <h3>Contact Us</h3>
            <h3>FAQs</h3>
            <h3>Size Guide</h3>
            <h3>Store Locator</h3>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
