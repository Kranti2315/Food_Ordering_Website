const loadRazorpay = (order) => {
    const options = {
        key: "rzp_test_YOUR_KEY_ID", // replace with your Key ID
        amount: order.amount,
        currency: order.currency,
        name: "My Food App",
        description: "Test Transaction",
        order_id: order.id,
        handler: function (response) {
            alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
            // Here you can trigger an API to save the order to MongoDB
        },
        theme: {
            color: "#3399cc"
        }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
};
