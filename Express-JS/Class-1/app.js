const express = require("express");

const app = express();

const port = 3000;

// app.get('/' , (req , res) =>{
//   res.send("Select Your Favorite Fruits")
// }
app.get('/selectFruits' , (req , res) =>{
  
res.send(
  {
    fruits: [
      { name: "Apple", price: 100 },
      { name: "Banana", price: 50 },
      { name: "Mango", price: 80 },
      { name: "Orange", price: 60 }
    ]
  })
})

app.listen(port , ()=>{
  console.log(`Server is running on http://localhost:${port}`)
})
log