import express from  "express"
const app = express();

const PORT = process.env.PORT ?? 3000

app.get('/' , (req , res)=>{
    return res.json("Ganpati Bappa Maurya v1");
})

app.listen(PORT , ()=>{
    console.log(`Server is started listing at port ${PORT}`);
})