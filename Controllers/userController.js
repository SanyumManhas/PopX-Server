const userModel = require('../Models/userModel');
const bcrypt = require('bcrypt');

require('dotenv').config();

const saltRounds = 10;

exports.createUser = async(req,res)=>{
    try{   
    const hash = bcrypt.hashSync(req.body.pass, saltRounds);
    let company = "Not Mentioned"
    if(req.body.compname)
    {
        company = req.body.compname;
    }
    const result = new userModel({
        fullname:req.body.fullname,
        email:req.body.email,
        password:hash,
        phone:req.body.phone,
        company:company,
        Agency:req.body.agency
    })

    const added = await result.save();

    if(added)res.status(200).send({success:true});
    }
    catch(e)
    {
        res.status(500).send("Server Side Error- Couldnt Create User" +  e.message)
    }
}

exports.loginUser = async(req,res)=>{
    try{
        const user = await userModel.findOne({email:req.body.em});

        if(user)
        {
            const isMatch = bcrypt.compareSync(req.body.pass,user.password);

            if(isMatch)
            {
                res.send({success:true, user});
            }
            else
            {
                res.send({success:false, msg:"Password seems to be incorrect!"})
            }
        }
        else
        {
            res.send({success:false, msg:'email is incorrect!'})
        }
        
    }
    catch(e)
    {
        res.status(500).send("Server Side issue while Logging in");
    }
}

exports.logoutUser = async(req,res)=>{
    try{
        res.clearCookie("token", {
            httpOnly: true,
            // secure: true,
            sameSite: "lax",
            path: "/" 
        });
        res.send({ success: true});
    }
    catch(e)
    {
        res.status(500).send({success:false})
    }
}

exports.findUsers = async(req,res)=>{
    try{
        const {query} = req.body;

        const result = await userModel.find({username: {$regex:query, $options:'i'}});
        if(result.length>0)
        {
            res.status(200).send({users:result});
        }
        else
        {
            res.status(400)
        }
    }
    catch(e)
    {
        console.log(e.message);
        res.status(500).send("Server Side Error while finding Users", e.message);
    }
}

exports.getUser = async(req,res)=>{
    let token = req.cookies?.token; // assuming you set cookie name as 'token'
    
    if(!token)
    {
        const authHeader = req.headers.authorization;
        if(authHeader && authHeader.startsWith("Bearer "))
        {
            token = authHeader.split(" ")[1];
        }
    }

    if (!token) return res.status(401).send("Unauthorized");

    try{
        const decoded = jwt.verify(token, SECRET_KEY);
        const userdata = await userModel.findOne({_id: decoded.id});
        res.status(200).send({ success: true, user: userdata});
    }
    catch(e)
    {
        console.log(e.message);
    }
}