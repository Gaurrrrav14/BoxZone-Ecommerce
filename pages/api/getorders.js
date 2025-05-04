import connectDb from "@/middleware/mongoose";
import Order from "@/models/Order";

const handler = async (req, res) => {
  const { userId } = req.query;
  const orders = await Order.find({ userId });
  res.status(200).json({ orders });
};

export default connectDb(handler);
