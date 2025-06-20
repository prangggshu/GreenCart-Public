import jwt from "jsonwebtoken";

const authUser = async (req, res, next)=>{
    const {token} = req.cookies;


    if (!token) {
        return res.json({success: false, message: 'Not Authorized, No token'})
    }
    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET)
        
        if (tokenDecode.id) {
            if (!req.body) { //Was Getting an error "Cannot set properties of undefined (setting 'userId')", So we defined req.body with empty object
                req.body = {};
            }
            req.body.userId = tokenDecode.id
        }
        else{
            return res.json({success: false, message: 'Not Authorized'})
        }
        next();
    } catch (error) {
        res.json({success: false, message: error.message})
    }
}
export default authUser;