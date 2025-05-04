import connectDb from "@/middleware/mongoose";
import Order from "@/models/Order";

const handler = async (req, res) => {
  const orders = await Order.find(); // Fetch all orders, no filter
  res.status(200).json({ orders });
};

export default connectDb(handler);
