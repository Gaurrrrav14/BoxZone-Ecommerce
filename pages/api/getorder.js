import connectDb from "@/middleware/mongoose";
import Order from "@/models/Order";

const handler = async (req, res) => {
  const { id } = req.query;
  const order = await Order.findById(id);
  res.status(200).json({ order });
};

export default connectDb(handler);
