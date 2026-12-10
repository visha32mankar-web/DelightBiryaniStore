
const adminMiddleware = (req, res) => {
    try{
        if(!req.user){
            return res.status(401).json({
                sucess : false,
                message : "Authenticaton required"
            });
        }
        if(req.user.role !== "admin"){
            return res.status(403).json({
                sucess : false,
                message : "Access denied. Admin only!!!"
            });
        }
        next();
    }catch(error){
        return res.status(500).json({
            sucess : false,
            message : "Admin authentication failed"
        });
    }
};

module.exports =  adminMiddleware;