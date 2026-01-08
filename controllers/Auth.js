

const bcrypt = require("bcrypt");
const User = require("../model/User");

const jwt = require("jsonwebtoken");
const { ref } = require("node:process");

exports.register  = async(req,res)=>{

    try {
        const {name , email , password} = req.body;

        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(400).json({
                success:false,
                message:"User already exist",
            })
        }

        let hashedPassword;

        try {
            hashedPassword = await bcrypt.hash(password,10);
            
        } catch (error) {
            return res.status(500).json({
                success:false,
                message:"Error in hashing password"
            })
        }

        let user = await User.create({
            name,email,password:hashedPassword
        })

        return res.status(201).json({
            success:true,
            data:user,
            message:"User created successfully"
        })

        
    } catch (error) {

        console.log(error);
        return res.status(500).json({
            success:false,
            message:"User cannot register,Please try again later"
        })
        
    }
}


exports.login = async(req,res)=>{

    try {

        const {email, password} = req.body;

        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"Please fill all the details carefully"
            })
        }

        let user = await User.findOne({email});

        if(!user){
            return res.status(401).json({
                success:false,
                message:"user does not exist"
            })
        }

        const payload = {
            id:user._id,

        }

        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.status(403).json({
                success:false,
                message:"Invalid Password"
            })
        }

        const accessToken = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            {expiresIn:"1m"}
        )
        
        const refreshToken = jwt.sign(
            payload,
            process.env.REFRESH_SECRET,
            {expiresIn:"7d"}
        )
        user.refreshToken = refreshToken;
        await user.save();
          
        return res.status(200).json({
            success:true,
            accessToken,
            refreshToken
        })
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Login failed"
        })
        
    }
}


exports.refreshToken = async(req,res)=>{
    const {refreshToken} = req.body;

    if(!refreshToken){
        return res.status(401).json({
            success:false,
            message:"Refresh token missing"

        })
    }
    
    const user = await User.findOne({refreshToken});
    if(!user) {
        return res.status(400).json({
            success:false,
            message:"invalid refresh token "
        })
    }

    jwt.verify(refreshToken,process.env.REFRESH_SECRET,(err,decode)=>{

        if(err){
            return res.status(403).json({
                success:false,
                message:"Refresh token expired"
            })
        }

        const newAccessToken = jwt.sign(
            {id:decode.id},
            process.env.JWT_SECRET,
            {expiresIn:"1m"}
        )
        res.status(200).json({
            success:true,
            accessToken:newAccessToken,
            
        })
    })
}