import express  from "express";
import axios from "axios";



const app = express();
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`App listening on port ${PORT}`);
  });


app.get('/',(req,res)=>
    {
        res.send("HELLO FROM EXPRESSS");    
    })
app.get("/api/users",async(req,res)=>
    {
        try{
            const apiResponse = await axios.get('https://dummyjson.com/quotes');
            console.log(apiResponse.data); 
    
            // Send the already parsed JSON data back using the server's response object
            res.json(apiResponse.data); 
        }
        catch(error)
        {
            console.log(error);
        }
    })