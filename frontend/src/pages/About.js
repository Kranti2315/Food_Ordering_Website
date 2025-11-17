import React from 'react';
import Footer from './Footer';


export default function About() {
  const h1 = {
    fontWeight: 'bolder',
    marginTop: '20px',
    textAlign: 'center',
  };

  const containerStyles = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'center',
    padding: '30px 15px',
  };

  const cardStyles = {
    flex: '1 1 300px',
    maxWidth: '500px',
    height: 'auto',
    marginTop: '20px',
  };

  return (
    <div>
      <div
        style={{
          backgroundImage: 'url("bn8.jpg")',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          minHeight: '100vh',
          paddingBottom: '40px',
        }}
      >
        <div className="container" style={containerStyles}>
          <div className="image" style={cardStyles}>
            <img
              src="bn6.jpg"
              alt="Restaurant"
              style={{ width: '100%', height: 'auto', borderRadius: '12px' }}
            />
          </div>

          <div
            className="msg"
            style={{
              ...cardStyles,
              backgroundColor: '#faf6aa',
              opacity: 0.95,
              borderRadius: '12px',
              padding: '20px',
            }}
          >
            <h1 style={h1}>
              <i>About Us</i>
            </h1>
            <p
              style={{
                color: '#212121',
                fontWeight: '500',
                fontSize: '16px',
                lineHeight: '1.6',
              }}
            >
              <i>
                Welcome to Global Flavours! <br />
                Since 1999, we’ve been serving delicious Indian cuisine in
                Satara, culinary expert with 26 years of experience.
                Specializing in flavorful Nonveg dishes, we use fresh, locally
                sourced ingredients to deliver authentic taste in every bite.
                <br />
                Whether it’s a casual meal, a celebration, or a cozy dinner, our
                friendly team is here to provide exceptional service and create
                memorable dining experiences.
                <br />
                We’re excited to be part of your culinary journey and look
                forward to serving you!
              </i>
            </p>
          </div>
        </div>

        <div
          className="container"
          style={{
            backgroundColor: '#faf6aa',
            padding: '60px 60px',
            borderRadius: '12px',
          }}
        >
          <h1 style={{ textAlign: 'center' }}>Our Team</h1>

          { }
          <div
            className="row text-center"
            style={{
              display: 'flex',
              flexWrap: 'nowrap',
              overflowX: 'auto',
              gap: '70px',
              justifyContent: 'flex-center',
              padding: '10px 0',
            }}
          >
            {[
              { src: 'Kra3.jpg', name: 'Kranti Lohar (Owner)' },
              { src: 'Trupti.jpg', name: 'Trupti Jadhav (Chef)' },
              { src: 'Dik.jpg', name: 'Diksha Jadhav (Chef)' },
              { src: 'Komi.jpg', name: 'Komal Patole (Manager)' },
            ].map((person, index) => (
              <div
                key={index}
                style={{
                  flex: '0 0 200px',
                  maxWidth: '200px',
                  textAlign: 'center',
                }}
              >
                <img
                  src={person.src}
                  alt={person.name}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                    transition: 'transform 0.3s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <h5 style={{ marginTop: '10px' }}>{person.name}</h5>
              </div>
            ))}
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
}
