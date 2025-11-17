import React from 'react';

const FeedbackTemplate = () => {
    const reviews = [
        {
            name: 'Ayesha Khan',
            review: 'Absolutely delicious! The biryani was perfectly spiced and the service was top-notch.',
            rating: 5,
            image: 'https://randomuser.me/api/portraits/women/68.jpg',
        },
        {
            name: 'Rahul Mahtre',
            review: 'Great taste and value for money. Will definitely come back with friends!',
            rating: 4,
            image: 'https://randomuser.me/api/portraits/men/22.jpg',
        },
        {
            name: 'Sneha Patil',
            review: 'The chocolate lava cake was heavenly! Beautiful ambiance too.',
            rating: 5,
            image: 'https://randomuser.me/api/portraits/women/55.jpg',
        },
        {
            name: 'Arjun More',
            review: 'Good food but the wait time was a bit long. Staff was friendly though.',
            rating: 3,
            image: 'https://randomuser.me/api/portraits/men/40.jpg',
        },
    ];

    const styles = {
        container: {
            maxWidth: '1100px',
            margin: '50px auto',
            fontFamily: 'Segoe UI, sans-serif',
        },
        title: {
            textAlign: 'center',
            fontSize: '20px',
            fontWeight: '600',
            marginBottom: '20px',
            borderBottom: '2px solid #eee',
            paddingBottom: '10px',
        },
        grid: {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
        },
        card: {
            backgroundColor: '#f5f5f5',
            borderRadius: '8px',
            padding: '20px',
            display: 'flex',
            gap: '15px',
        },
        profile: {
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            objectFit: 'cover',
            backgroundColor: '#ddd',
        },
        content: {
            flex: 1,
        },
        name: {
            fontWeight: '600',
            marginBottom: '5px',
        },
        about: {
            color: '#666',
            fontSize: '14px',
            marginBottom: '8px',
        },
        stars: {
            color: '#00b67a',
            marginBottom: '8px',
            fontSize: '16px',
        },
        text: {
            fontSize: '14px',
            color: '#333',
        },
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#faf6aa', paddingTop: "10px" }}>

            <div style={styles.container}>
                <div style={styles.title}>Recent Reviews</div>
                <div style={styles.grid}>
                    {reviews.map((review, index) => (
                        <div key={index} style={styles.card}>
                            <img
                                src={
                                    review.image
                                        ? review.image
                                        : 'https://via.placeholder.com/50x50?text=👤'
                                }
                                alt="profile"
                                style={styles.profile}
                            />
                            <div style={styles.content}>
                                <div style={styles.name}>{review.name}</div>
                                <div style={styles.about}>
                                    wrote a review about{' '}
                                    <strong style={{ color: '#222' }}>{review.about}</strong>
                                </div>
                                <div style={styles.stars}>
                                    {'★'.repeat(review.rating)}{' '}
                                    {'☆'.repeat(5 - review.rating)}
                                </div>
                                <div style={styles.text}>{review.review}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FeedbackTemplate;
