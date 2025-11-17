
import Footer from './Footer';

const HomeMenu = () => {

  


  const menuItems = [
    {
      title: 'PURI BHAJI',
      image: 'puribhaji.jpg',
      link: '/Veg'
    },
    {
      title: 'PRAWNS BIRYANI',
      image: 'prawnsb.jpeg',
      link: '/Nonveg'
    },
    {
      title: 'JALEBI',
      image: 'jalebi.jpeg',
      link: '/Dessert',
    },
    {
      title: 'MANGO LASSI',
      image: 'ml.jpeg',
      link: '/Drinks',
    },
  ];

  return (
    <div>
      <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item">
            <video
              style={{
                width: "100vw",
                height: "570px",
                display: "block",
                objectFit: "cover"
              }}

              autoPlay
              loop
              muted
              src="home3.mp4"
            />
            <div className="carousel-caption d-none d-md-block">
              <h3 style={{ color: "white", fontWeight: "bold" }}>Global Flavours Await</h3>
              <p style={{ color: "white" }}>Experience culinary perfection with us.</p>
            </div>
          </div>
          <div className="carousel-item active">
            <video
              style={{
                width: "100vw",
                height: "570px",
                display: "block",
                objectFit: "cover"
              }}

              autoPlay
              loop
              muted
              src="home4.mp4"
            />


            <div className="carousel-caption d-none d-md-block">
              <h3 style={{ color: "white", fontWeight: "bold" }}>Global Flavours Await</h3>
              <p style={{ color: "white" }}>Experience culinary perfection with us.</p>
            </div>
          </div>
          <div className="carousel-item ">
            <img src="home1.jpg" style={{ height: "600px", width: "100%" }} />
            <div className="carousel-caption d-none d-md-block">
              <h3 style={{ color: "white", fontWeight: "bold" }}>Explore Our Signature Dishes</h3>
              <p style={{ color: "white" }}>Fresh ingredients, amazing taste!</p>
            </div>
          </div>
          <div className="carousel-item">
            <img src="home2.jpg" style={{ height: "600px", width: "100%" }} />
            <div className="carousel-caption d-none d-md-block">
              <h3 style={{ color: "white", fontWeight: "bold" }}>Savor Every Bite</h3>
              <p style={{ color: "white", fontWeight: "bolder" }}>Authentic flavors from around the world.</p>
            </div>
          </div>

        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>
      <div style={styles.container}>
        <br />
        <h2 style={styles.heading}>View Our Menu</h2>
        <div style={styles.cardContainer}>
          {menuItems.map((item, index) => (
            <div key={index} style={styles.card}>
              <img src={item.image} alt={item.title} style={styles.cardImage} />
              <h4 style={styles.title}>{item.title}</h4>
              <a href={item.link || '#'} style={styles.button}>
                Explore Menu
              </a>
            </div>

          ))}
        </div>
        <br /><br /><br /><br />
      </div>
      <Footer/>
    </div>
    

  );
};

const styles = {
  container: {
    backgroundColor: '#fef7ec',
    fontFamily: 'Arial, sans-serif',


  },
  heading: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '40px',
    textAlign: "center",

  },
  cardContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '30px',
  },
  card: {
    width: '250px',
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '20px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  cardImage: {
    width: '100%',
    height: '180px',
    borderRadius: '20px',
    marginBottom: '15px',
    objectFit: 'cover',
  },


  title: {
    marginBottom: '10px',
    fontSize: '1rem',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#fcb900',
    color: 'black',
    padding: '10px 20px',
    textDecoration: 'none',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '0.875rem',
  },
  contain: {
    width: "300px",
    margin: "100px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    backgroundColor: "#fff",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    marginLeft: "850px",
    marginBottom: "170px",
    opacity: "0.9"
  },
  head: {
    marginBottom: "20px",
    color: "black"

  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    width: '250px'
  },
  input: {
    padding: '10px',
    fontSize: '14px'
  },
  butt: {
    backgroundColor: '#4e2600',
    color: '#fff',
    padding: '10px',
    border: 'none',
    cursor: 'pointer'
  },
  error: {
    color: 'red',
    fontSize: '14px'
  }

};

export default HomeMenu;
