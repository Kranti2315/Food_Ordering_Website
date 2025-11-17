import React, { useState, useRef } from 'react';
import Footer from './Footer';

const styles = {
  head: {
    backgroundColor: '#5a2a0c',
    color: 'white',
    padding: '50px 10%',
    width: '100%',
  },
  rows: {
    display: 'flex',
    flexWrap: 'wrap',
    backgroundColor: '#fef7ec',
    justifyContent: 'center',
    padding: '40px 20px',
  },
  secondhead: {
    backgroundColor: '#fef7ec',
    color: 'black',
    padding: '40px 20px',
    flex: '1 1 300px',
    maxWidth: '600px',
    boxSizing: 'border-box',
    textAlign: 'justify',
  },
  thirdhead: {
    flex: '1 1 300px',
    maxWidth: '600px',
    padding: '20px',
    boxSizing: 'border-box',
  },
  img: {
    width: '100%',
    maxWidth: '550px',
    height: '350px',
    margin: '0 auto',
    display: 'block',
    borderRadius: '10px',
  },
  input: {
    width: '100%',
    padding: '12px',
    marginBottom: '20px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '14px',
    outline: 'none',
  },
  textarea: {
    width: '100%',
    padding: '12px',
    height: '100px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    resize: 'vertical',
    fontSize: '14px',
    outline: 'none',
    marginBottom: '20px',
  },
  label: {
    fontWeight: '500',
    marginBottom: '6px',
    display: 'block',
    color: '#333',
  },
  button: {
    backgroundColor: '#20c997',
    color: '#fff',
    padding: '12px 20px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    width: '100%',
    fontWeight: 'bold',
    fontSize: '16px',
    transition: 'background-color 0.3s ease',
  },
  buttonHover: {
    backgroundColor: '#06402B',
  },
  card: {
    backgroundColor: '#f9f9f9',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
    width: '100%',
    boxSizing: 'border-box',
  },
  heading: {
    marginBottom: '24px',
    fontSize: '28px',
    fontWeight: '600',
    color: '#333',
  },
  map: {
    backgroundColor: '#faf6aa',
    width: '100%',
    height: '250px',
    marginTop: '20px',
    borderRadius: '12px',
    overflow: 'hidden',
  }
};

const Contact = () => {
  const [isHovering, setIsHovering] = useState(false);
  const formRef = useRef(null);

  const shoot = (e) => {
    e.preventDefault();
    alert("Thank you for reaching out! We'll get back to you shortly.");
    formRef.current.reset();
  };

  return (
    <div>
      <div style={styles.head}>
        <h1>Contact Us</h1>
      </div>

      <div style={styles.rows}>
        <div style={styles.secondhead}>
          <div className='row' style={{ display: 'flex' }}>
            <div className='col-sm-2'><strong>Address:</strong></div>
            <div className='col-sm-10'>
              Global Flavour Restaurant, A5/02, Opposite King Palace, Powai Naka, Satara - 415517
            </div>
          </div>
          <hr />
          <div className='row' style={{ display: 'flex' }}>
            <div className='col-sm-2'><strong>Connect:</strong></div>
            <div className='col-sm-10'>
              <div className='row'>
                <div className='col-sm-4'>02162-278046</div>
                <div className='col-sm-5'>globalflavours@gmail.com</div>
              </div>
            </div>
          </div>
          <hr />
          <div className='row' style={{ display: 'flex' }}>
            <div className='col-sm-2'><strong>Hours:</strong></div>
            <div className='col-sm-10'>
              Tuesday–Sunday: 10:00 AM – 11:00 PM<br /><br />
              Monday: Closed
            </div>
          </div>
          <hr />
        </div>

        <div style={styles.thirdhead}>
          <div style={styles.map}>
            <iframe
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3801.2647585489385!2d74.00083827499246!3d17.684948683253836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc239ef6aaaaaab%3A0xbedfacc00e451be7!2sSavitribai%20Phule%20Mahila%20Mahavidyalaya!5e0!3m2!1sen!2sin!4v1744695582865!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Google Map"
            />

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
