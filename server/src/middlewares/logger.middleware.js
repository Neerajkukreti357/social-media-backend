export const logger = (req,res,next) => {
    console.log(`${req.method} ${req.url}`)
    next();
}

export const timeLogger = (req,res,next) => {
    console.log(`Time of this request is. : ${new Date().toDateString()}`)
    next()
}