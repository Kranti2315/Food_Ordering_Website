import React from 'react';

function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-column">
            <h3>Global Flavours</h3>
            <p>Experience culinary perfection with us.</p>
          </div>
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/Aboutus">About Us</a></li>
              <li><a href="/Contact">Contact</a></li>
              <li><a href="/Register">Register</a></li>

              
            </ul>
          </div>
          <div className="footer-column">
            <h4>Contact</h4>
            <p>Email: globalflavours@gmail.com</p>
            <p>Phone: 02162-278046</p>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; 2025 Global Flavours. All rights reserved.
        </div>
      </footer>

      {/* Internal CSS */}
      <style>
        {`
        .footer {
          background-color: #000;
          color: #fff;
          padding: 40px 20px 10px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          max-width: 1200px;
          margin: 0 auto;
        }

        .footer-column {
          flex: 1 1 300px;
          margin: 10px 20px;
        }

        .footer-column h3, .footer-column h4 {
          margin-bottom: 15px;
          color: #fef7ec;
        }

        .footer-column ul {
          list-style: none;
          padding: 0;
        }

        .footer-column ul li {
          margin-bottom: 10px;
        }

        .footer-column ul li a {
          color: #ddd;
          text-decoration: none;
        }

        .footer-column ul li a:hover {
          text-decoration: underline;
          color:#fcb900;
        }

        .footer-bottom {
          text-align: center;
          padding-top: 20px;
          font-size: 14px;
          border-top: 1px solid #444;
          margin-top: 30px;
        }

        @media (max-width: 768px) {
          .footer-content {
            flex-direction: column;
            align-items: center;
          }

          .footer-column {
            text-align: center;
          }
        }
        `}
      </style>
    </>
  );
}

export default Footer;
