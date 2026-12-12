
require("dotenv").config({
  path: require("path").join(__dirname, ".env"),
});

const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);
dns.setDefaultResultOrder("ipv4first");

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User");

const createAdmin = async () => {
  try {
    const {
      MONGO_URI,
      ADMIN_NAME,
      ADMIN_EMAIL,
      ADMIN_PASSWORD,
    } = process.env;

    if (!MONGO_URI || !ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error(
        "Missing MONGO_URI or Admin credentials in .env"
      );
    }

    if (ADMIN_PASSWORD.length < 12) {
      throw new Error(
        "Admin password must be at least 12 characters."
      );
    }

    await mongoose.connect(MONGO_URI);

    console.log("MongoDB Connected");

    const email = ADMIN_EMAIL.trim().toLowerCase();

    let admin = await User.findOne({ email });

    const hashedPassword = await bcrypt.hash(
      ADMIN_PASSWORD,
      10
    );

    if (admin) {
      admin.name = ADMIN_NAME.trim();
      admin.role = "admin";
      admin.password = hashedPassword;

      await admin.save();

      console.log("Existing account updated to Admin.");
    } else {
      admin = await User.create({
        name: ADMIN_NAME.trim(),
        email,
        password: hashedPassword,
        role: "admin",
      });

      console.log("New Admin account created.");
    }

    console.log("Admin email:", email);
    console.log("Admin setup completed successfully.");
  } catch (error) {
    console.error(
      "Admin creation failed:",
      error.message
    );

    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
};

createAdmin();
