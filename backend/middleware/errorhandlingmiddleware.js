const errorhandlemiddleware=(err,req,res,next)=>{
    const statuscode=err.Statuscode || 500;
    res.status(statuscode).json({
        success:false,
        message:err.meaasage || "Internal error"
    })
}
module.exports = errorhandlemiddleware