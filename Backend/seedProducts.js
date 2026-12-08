
import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Product from "./models/productModel.js";

const menImages = [
  "photo-1521572163474-6864f9cf17ab",
  "photo-1523398002811-999ca8dec234",
  "photo-1503342217505-b0a15ec3261c",
  "photo-1515886657613-9f3515b0c78f",
  "photo-1529139574466-a303027c1d8b",
  "photo-1516826957135-700dedea698c",
  "photo-1512436991641-6745cdb1723f",
  "photo-1551028719-00167b16eac5",
  "photo-1591047139829-d91aecb6caea",
  "photo-1618354691373-d851c5c3a990",
];

const womenImages = [
  "photo-1483985988355-763728e1935b",
  "photo-1490481651871-ab68de25d43d",
  "photo-1539109136881-3be0616acf4b",
  "photo-1515886657613-9f3515b0c78f",
  "photo-1529139574466-a303027c1d8b",
  "photo-1551232864-3f0890e580d9",
  "photo-1544441893-675973e31985",
  "photo-1595777457583-95e059d581b8",
  "photo-1594633312681-425c7b97ccd1",
  "photo-1584917865442-de89df76afd3",
];

const menData = [
  ["Classic Cotton T-Shirt", "T-Shirts", 599, 30],
  ["Oversized Printed T-Shirt", "T-Shirts", 799, 25],
  ["Polo Neck T-Shirt", "T-Shirts", 699, 20],
  ["Premium Black T-Shirt", "T-Shirts", 649, 25],
  ["Casual White T-Shirt", "T-Shirts", 549, 30],
  ["Slim Fit Casual Shirt", "Shirts", 999, 15],
  ["Formal Blue Shirt", "Shirts", 1199, 20],
  ["Checked Casual Shirt", "Shirts", 1099, 18],
  ["Denim Shirt", "Shirts", 1299, 12],
  ["Linen Summer Shirt", "Shirts", 899, 20],
  ["Classic Blue Jeans", "Jeans", 1499, 20],
  ["Slim Fit Black Jeans", "Jeans", 1599, 15],
  ["Relaxed Fit Jeans", "Jeans", 1399, 18],
  ["Ripped Denim Jeans", "Jeans", 1699, 12],
  ["Dark Wash Jeans", "Jeans", 1499, 20],
  ["Casual Cotton Hoodie", "Hoodies", 1299, 20],
  ["Oversized Hoodie", "Hoodies", 1499, 15],
  ["Zip-Up Hoodie", "Hoodies", 1599, 12],
  ["Classic Sweatshirt", "Sweatshirts", 1199, 20],
  ["Printed Sweatshirt", "Sweatshirts", 1299, 15],
  ["Casual Denim Jacket", "Jackets", 1999, 10],
  ["Bomber Jacket", "Jackets", 2499, 8],
  ["Lightweight Summer Jacket", "Jackets", 1899, 12],
  ["Cotton Cargo Pants", "Trousers", 1399, 15],
  ["Formal Slim Fit Trousers", "Trousers", 1299, 18],
];

const womenData = [
  ["Floral Summer Dress", "Dresses", 1499, 20],
  ["Elegant Maxi Dress", "Dresses", 1899, 12],
  ["Casual Midi Dress", "Dresses", 1299, 18],
  ["Party Wear Dress", "Dresses", 2499, 10],
  ["Classic Black Dress", "Dresses", 1699, 15],
  ["Printed Cotton Kurti", "Kurtis", 799, 25],
  ["Straight Fit Kurti", "Kurtis", 999, 20],
  ["Anarkali Kurti", "Kurtis", 1499, 15],
  ["Embroidered Kurti", "Kurtis", 1299, 12],
  ["Casual Daily Wear Kurti", "Kurtis", 699, 25],
  ["High Waist Blue Jeans", "Jeans", 1499, 20],
  ["Wide Leg Jeans", "Jeans", 1599, 15],
  ["Slim Fit Black Jeans", "Jeans", 1399, 18],
  ["Straight Fit Denim", "Jeans", 1499, 20],
  ["Flared Denim Jeans", "Jeans", 1699, 12],
  ["Oversized Casual T-Shirt", "T-Shirts", 699, 25],
  ["Printed Women T-Shirt", "T-Shirts", 599, 30],
  ["Basic White T-Shirt", "T-Shirts", 549, 30],
  ["Crop Top", "Tops", 799, 20],
  ["Elegant Party Top", "Tops", 999, 15],
  ["Casual Floral Top", "Tops", 899, 18],
  ["Women Denim Jacket", "Jackets", 1999, 10],
  ["Winter Woolen Sweater", "Sweaters", 1599, 15],
  ["Classic Women Cardigan", "Sweaters", 1399, 12],
  ["Casual Wide Leg Trousers", "Trousers", 1299, 18],
];

const makeProducts = (data, category, images) => {
  return data.map(([name, subCategory, price, stock], index) => ({
    name,
    description: `${name} from FASHIONORA. Designed for comfort, style and everyday fashion.`,
    price,
    category,
    subCategory,
    images: [
      `https://images.unsplash.com/${images[index % images.length]}?auto=format&fit=crop&w=800&q=80`,
    ],
    sizes:
      category === "Men"
        ? ["S", "M", "L", "XL", "XXL"]
        : ["XS", "S", "M", "L", "XL"],
    stock,
    isFeatured: index < 4,
  }));
};

const products = [
  ...makeProducts(menData, "Men", menImages),
  ...makeProducts(womenData, "Women", womenImages),
];

const seedProducts = async () => {
  try {
    await connectDB();

    const operations = products.map((product) => ({
      updateOne: {
        filter: {
          name: product.name,
          category: product.category,
        },
        update: { $setOnInsert: product },
        upsert: true,
      },
    }));

    const result = await Product.bulkWrite(operations);

    console.log("Product seeding completed!");
    console.log("Total products in seed file:", products.length);
    console.log("New products added:", result.upsertedCount);
    console.log("Already existing products skipped:", result.matchedCount);

  } catch (error) {
    console.error("Seeding Error:", error.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

seedProducts();
