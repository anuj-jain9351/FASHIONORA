
import mongoose from "mongoose";
import Order from "../models/orderModel.js";
import Cart from "../models/cartModel.js";
import Product from "../models/productModel.js";

// Place New Order
export const placeOrder = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { shippingAddress, paymentMethod = "COD" } = req.body;

    // Validate shipping address
    const requiredFields = [
      "fullName",
      "phone",
      "address",
      "city",
      "state",
      "pincode",
    ];

    if (
      !shippingAddress ||
      requiredFields.some(
        (field) => !shippingAddress[field]?.toString().trim()
      )
    ) {
      return res.status(400).json({
        message: "Please provide complete shipping address",
      });
    }

    // Only COD is supported currently
    if (paymentMethod !== "COD") {
      return res.status(400).json({
        message: "Only Cash on Delivery is available",
      });
    }

    let createdOrder;

    await session.withTransaction(async () => {
      // Find user's cart
      const cart = await Cart.findOne({
        user: req.user._id,
      }).session(session);

      if (!cart || cart.items.length === 0) {
        throw new Error("Your cart is empty");
      }

      const orderItems = [];
      let totalAmount = 0;

      // Validate products and calculate total
      for (const item of cart.items) {
        const product = await Product.findById(item.product).session(session);

        if (!product) {
          throw new Error("A product in your cart is no longer available");
        }

        if (product.stock < item.quantity) {
          throw new Error(`${product.name} is out of stock`);
        }

        if (
          product.sizes?.length &&
          !product.sizes.includes(item.size)
        ) {
          throw new Error(`Invalid size for ${product.name}`);
        }

        orderItems.push({
          product: product._id,
          name: product.name,
          image: product.images?.[0] || "",
          price: product.price,
          quantity: item.quantity,
          size: item.size,
        });

        totalAmount += product.price * item.quantity;
      }

      // Reduce stock safely
      for (const item of cart.items) {
        const result = await Product.updateOne(
          {
            _id: item.product,
            stock: { $gte: item.quantity },
          },
          {
            $inc: { stock: -item.quantity },
          },
          { session }
        );

        if (result.modifiedCount !== 1) {
          throw new Error(
            "Stock changed. Please refresh your cart and try again"
          );
        }
      }

      // Create order
      const orders = await Order.create(
        [
          {
            user: req.user._id,
            items: orderItems,
            totalAmount,
            shippingAddress,
            paymentMethod: "COD",
            paymentStatus: "Pending",
          },
        ],
        { session }
      );

      createdOrder = orders[0];

      // Clear cart
      cart.items = [];
      await cart.save({ session });
    });

    return res.status(201).json({
      message: "Order placed successfully",
      order: createdOrder,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  } finally {
    await session.endSession();
  }
};



// Get Logged-in User Orders
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: orders.length,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// Admin: Get All Orders
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    const totalSales = orders.reduce(
      (total, order) => total + order.totalAmount,
      0
    );

    res.status(200).json({
      count: orders.length,
      totalSales,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Admin: Update Order Status
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;

    const allowedStatuses = [
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({
        message: "Invalid order status",
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus },
      {
        new: true,
        runValidators: true,
      }
    ).populate("user", "name email");

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json({
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// ise padhna he 
