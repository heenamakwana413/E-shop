const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const upload = require("./middleware/upload");
const userRoute = require("./routes/userRoute");
const productRoute = require("./routes/productroute");
const categoryRoute = require("./routes/categoryRoute");
const cartRoute = require("./routes/cartRouter");
const  transporter  = require("./middleware/nodemailer"); 
const  orderRouter  = require("./routes/orderRoutes"); 
const app = express();
const port = 3000;

//mongose create connection
mongoose
  .connect("mongodb://localhost:27017/Backend_Prectish")
  .then(console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.use("/upload", express.static("upload"));
app.use(express.json());
app.use(cors());
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api/user", userRoute);
app.use('/api/product',productRoute);
app.use('/api/category', categoryRoute);
app.use('/api/cart', cartRoute);

app.use('/api/order',orderRouter);

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    const info = await transporter.sendMail({
      from: "heenamakwana413@gmail.com",
      to: "heenamakwana413@gmail.com",
      subject: "New Contact Form Message",
      text: `
        Name: ${name}
        Email: ${email}
        Phone: ${phone}
        Message: ${message}
      `,
    });

    console.log("Message sent:", info.messageId);

    res.status(200).json({
      success: true,
      message: "Message sent successfully!",
    });

  } catch (err) {
    console.error("Error while sending mail:", err);

    res.status(500).json({
      success: false,
      message: "Failed to send message",
    });
  }
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
