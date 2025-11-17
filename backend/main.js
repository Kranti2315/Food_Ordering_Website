var cn = require("./db")
var User = require("./models/user")
var express = require("express")
var parser = require("body-parser")
var cors = require("cors")
var multer = require("multer")
var fs = require("fs")
const upload = multer({ dest: 'tmp' });
var Admin = require("./models/admin")
var app = express()
app.use(express.static('public'));
var Item = require("./models/item")
app.use(cors({ credentials: true }))
var Cart = require("./models/cart")
var orders = require("./models/order")
var Feedback = require("./models/feedback")
const Razorpay = require("razorpay");

var ue = parser.urlencoded({ extended: true })
app.use(parser.json())

app.post('/createuser', ue, (req, res) => {
    var record = { name: req.body.name, address: req.body.address, contact: req.body.contact, email: req.body.email, password: req.body.password }
    User.create(record).then(() => {
        res.json({ 'message': 'Registration Successful' })
    }).catch(() => {
        res.json({ 'message': 'Registration Failed' })
    })
})

app.get("/login/:em/:ps", (req, res) => {
    User.findOne({ email: req.params.em, password: req.params.ps }).then((record) => {
        res.json(record)
    }).catch(() => {
        res.json({ message: 'Invalid Email or Password' })
    })
})
app.get("/alogin/:em/:ps", (req, res) => {
    Admin.findOne({ email: req.params.em, password: req.params.ps }).then((record) => {
        res.json(record)
    }).catch(() => {
        res.json({ message: 'Invalid Email or Password' })
    })
})
app.post("/additem", upload.single('file'), function (req, res) {
    if (req.file) {
        fs.readFile(req.file.path, function (err, data) {
            fs.writeFile(__dirname + "/public/" + req.file.originalname, data, function (err) {
                if (err)
                    res.json({ "message": "File not uploaded" })
                else {
                    var rec = { itemimage: req.file.originalname, itemid: req.body.itemid, itemname: req.body.itemname, type: req.body.type, price: req.body.price, description: req.body.description, serveno: req.body.serveno }
                    Item.create(rec).then((docs) => {
                        res.json({ "message": "Item Uploaded" })
                    })
                }
            })
        })
    }
})
app.get("/getitem/:type", (req, res) => {
    Item.find({ 'type': req.params.type }).then((records) => {
        res.json(records)
    })
})
app.get("/searchitem/:iid", (req, res) => {
    Item.findOne({ itemid: req.params.iid })  
        .then((record) => {
            res.json(record)
        })
        .catch(() => {
            res.json(null)
        })
})

app.post("/addcart/", ue, (req, res) => {
    var record = { emailid: req.body.emailid, itemid: req.body.itemid, qty: req.body.qty, amt: req.body.amt, itemimage: req.body.image }
    Cart.create(record).then(() => {
        res.json({ 'message': 'Item added to cart successfully' })
    })
})
app.get("/getcart/:em", (req, res) => {
    Cart.find({ emailid: req.params.em }).then(records => {
        let promises = records.map(row => {
            return Item.findOne({ itemid: row.itemid }).then(rec => {
                return {
                    itemid: rec.itemid,
                    itemimage: rec.itemimage,
                    itemname: rec.itemname,
                    price: rec.price,
                    qty: row.qty,
                    amt: row.amt,
                    emailid: row.emailid
                }
            })
        })

        Promise.all(promises).then(Items => {
            res.json(Items)
        }).catch(err => {
            res.status(500).json({ message: 'Error fetching cart items' })
        })
    }).catch(err => {
        res.status(500).json({ message: 'Error fetching cart records' })
    })
})
app.post("/addorder", ue, (req, res) => {
    var record = { emailid: req.body.emailid, itemid: req.body.itemid, qty: req.body.qty, amt: req.body.amt, orderno: req.body.orderno }
    console.log(JSON.stringify(record))

    orders.create(record).then((records) => {
        Cart.deleteMany({ emailid: req.body.emailid }).then()
    })
})
var orderitems = []
app.get("/getorder/:em", (req, res) => {
    orders.find({ emailid: req.params.em }).sort({ orderno: 1 }).then(records => {
        records.map(row => {
            Item.findOne({ itemid: row.itemid }).then(rec => {
                orderitems.push({
                    itemid: rec.itemid,
                    itemimage: rec.itemimage,
                    itemname: rec.itemname,
                    price: rec.price,
                    qty: row.qty,
                    amt: row.amt,
                    emailid: row.emailid,
                    orderno: row.orderno
                })
            })
        })
        res.json(orderitems)
        orderitems = []
    })
})

app.get("/getono", (req, res) => {
    orders.find({}, { orderno: 1 }).distinct("orderno").then((response)=> {
        res.json(response)
    })
})
app.get("/getorderdetails/:ono", async (req, res) => {
  try {
    const records = await orders.find({ orderno: req.params.ono });

    if(records.length === 0) {
      return res.status(404).json({ message: "Order not found" });
    }

    const orderitems1 = await Promise.all(records.map(async (row) => {
      const rec = await Item.findOne({ itemid: row.itemid });
      return {
        itemid: rec.itemid,
        itemimage: rec.itemimage,
        itemname: rec.itemname,
        price: rec.price,
        qty: row.qty,
        amt: row.amt
      };
    }));

    const email = records[0].emailid;  // get email from first record

    res.json({ email, items: orderitems1 });  // send email separately with items array
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});




// Add Feedback
app.post("/addfeedback", ue, (req, res) => {
    const { rating, feedback, email } = req.body;

    const newFeedback = new Feedback({
        rating,
        feedback,
        email,
        timestamp: new Date()
    });

    newFeedback.save()
        .then(() => res.json({ message: "Feedback submitted successfully" }))
        .catch((err) => {
            console.error(err);
            res.status(500).json({ message: "Error saving feedback" });
        });
});

// Get feedback by user email
app.get("/getfeedback/:email", (req, res) => {
    Feedback.find({ email: req.params.email })
        .then((records) => res.json(records))
        .catch((err) => {
            console.error(err);
            res.status(500).json({ message: "Error fetching feedback" });
        });
});



app.listen(9000, () => {
    console.log("Server started at http://localhost:9000/")
})