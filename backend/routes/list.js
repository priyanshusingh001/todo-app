const router = require("express").Router();
const User = require("../models/user");
const List = require("../models/list");

// ADD TASK
router.post("/addTask", async (req, res) => {
  try {
    const { title, body, email } = req.body;

    const existinguser = await User.findOne({ email });

    if (!existinguser) {
      return res.status(404).json({ message: "User not found" });
    }

    const list = new List({
      title,
      body,
      user: existinguser._id, // ✅ Corrected
    });

    await list.save();

    existinguser.list.push(list._id);
    await existinguser.save();

    return res.status(200).json({ list });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error" });
  }
});

// UPDATE TASK
router.put("/updateTask/:id", async (req, res) => {
  try {
    const { title, body, email } = req.body;
    const existinguser = await User.findOne({ email });

    if (!existinguser) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ Fixed: Use await instead of List.save()
    await List.findByIdAndUpdate(req.params.id, { title, body });

    return res.status(200).json({ message: "Task updated successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error" });
  }
});
//delete
router.delete("/deleteTask/:id",async(req,res)=>{
    try{
        const{email}=req.body;
        const existinguser=await User.findOneAndUpdate({email},
            {$pull:{list:req.params.id}}
        );
        if(existinguser){
            await List.findByIdAndDelete(req.params.id).then(()=>
            res.status(200).json({message:"Task deleted"})
        );
        }
    }catch(error){
        console.log(error);
    }
});
//get task
router.get("/gettasks/:id",async(req,res)=>{
    const list= await List.find({user:req.params.id}).sort({createdAt:-1});
    if(list.length !==0){
        res.status(200).json({list});
    }else{
    res.status(200).json({message:"No task"});
    }
});


module.exports = router;
