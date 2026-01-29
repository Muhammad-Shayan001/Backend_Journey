const express = require("express")
const app = express()
const { MongoClient , ObjectId} = require('mongodb')

const uri = "mongodb+srv://muhammadshayan:*****@cluster0.mme8zhq.mongodb.net/"
const client = new MongoClient(uri)
const dbName = "Class-2"
// console.log(client);


app.use('/GET' , (req , res)=>{
    res.send("working")

})
async function main() {
    await client.connect()
    console.log('Connected successfully to Database !');


    return "Done !"
}




main()
    .then(console.log)
    .catch(console.error)
    .finally(() => client.close());


app.listen(3000 , ()=>{
    console.log("server is running on port 3000");
    
})

