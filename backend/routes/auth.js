const router = require("express").Router();
const bcrypt = require("bcryptjs"); 
const User = require("../models/user");

// REGISTER ROUTE
router.post("/register", async (req, res) => {
  try {
    const { email, username, password } = req.body;

    const hashpassword = bcrypt.hashSync(password, 10);

    const user = new User({ email, username, password: hashpassword });

    await user.save();

    res.status(200).json({ user: user });
  } catch (error) {
    console.log("Error details:", error);
    res.status(400).json({ message: "User Already exists" });
  }
});

// SIGN IN ROUTE
router.post("/signin", async (req, res) => {
  try {
    const userData = await User.findOne({ email: req.body.email }); // ✅ Corrected

    if (!userData) {
      return res.status(400).json({ message: "Please sign in first" });
    }

    const isPasswordCorrect = bcrypt.compareSync(req.body.password, userData.password);

    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Password is not correct" });
    }

    const { password, ...others } = userData._doc; // ✅ Corrected
    res.status(200).json(others);
  } catch (error) {
    res.status(400).json({ message: "User Already Exists" });
  }
});

module.exports = router;
