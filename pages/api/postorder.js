// pages/api/postorder.js
import connectDb from "@/middleware/mongoose";
import Order from "@/models/Order";

const handler = async (req, res) => {
  if (req.method === 'POST') {
    try {
      const { userId, products, address, amount } = req.body;
      
      const order = new Order({
        userId,
        products,
        address,
        amount,
        status: "Pending"
      });

      await order.save();
      res.status(200).json({ success: true, order });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  } else {
    res.status(400).json({ error: "Invalid method" });
  }
};

export default connectDb(handler);
