import jwt from 'jsonwebtoken';

const authSeller = async (req, res, next) => {
    const { sellerToken } = req.cookies;

    if (!sellerToken) {
        return res.json({success: false, message: "Not Authrized"})
    }
    try {
            const tokenDecode = jwt.verify(sellerToken, process.env.JWT_SECRET)
            
            if (tokenDecode.email === process.env.SELLER_EMAIL) {
                // if (!req.body) { //Was Getting an error "Cannot set properties of undefined (setting 'userId')", So we defined req.body with empty object
                //     req.body = {};
                // }
                // req.body.userId = tokenDecode.id
                next();
            }
            else{
                return res.json({success: false, message: 'Not Authorized'})
            }
            
        } catch (error) {
            res.json({success: false, message: error.message})
        }
}
export default authSeller
