const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express()
const admin = require("firebase-admin");
const jwt = require('jsonwebtoken');
require("dotenv").config();
const port = process.env.PORT || 4008;



// index.js
const decoded = Buffer.from(process.env.FIREBASE_SERVICE_KEY, "base64").toString("utf8");
const serviceAccount = JSON.parse(decoded);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});


//Midileware 
app.use(cors());
app.use(express.json())


//! firebase authorization 

const firebaseAuthorization = async (req,res,next) => {
    // console.log(req.headers.authorization)
    if(!req.headers.authorization){
        return res.status(403).send({message:'unauthorize access'})
    }
    const token = req.headers.authorization.split(' ')[1]

    if(!token){
         return res.status(403).send({message:'unauthorize access'})
    }

    try{
        const userInfo = await admin.auth().verifyIdToken(token);
        req.token_email = userInfo.email
        next()
    }
    catch{
        return res.status(401).send({message:'unathorize access'})
    }

}




//! JWT Authorization 
// const verifyJWTToken = (req,res,next) => {
//      console.log(req.headers.authorization)
//      if(!req.headers.authorization){
//         return res.status(403).send({message:'UnAuthorize Access'})
//      }
//      const token = req.headers.authorization.split(' ')[1]

//      if(!token){
//         return res.status(403).send({message:'UnAuthorize Access'})
//      }

//      jwt.verify(token,process.env.JWT_SECRET,(err,decoded) => {
//         if(err){
//              return res.status(403).send({message:'UnAuthorize Access'})
//         }
//         req.token_email = decoded.email
//         next()
//      })

     
// }



const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.iweq9cs.mongodb.net/?appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // await client.connect();

        const smartDB = client.db('smartDB');
        const productCollection = smartDB.collection('products');
        const bidsCollection = smartDB.collection('bids')
        const userCollection = smartDB.collection('users')

        //! JWT Related APIS 
        app.post('/getToken',(req,res) => {
            const loggedUser = req.body;
            const token = jwt.sign(loggedUser,process.env.JWT_SECRET,{expiresIn:'5h'})
            res.send({token:token})
        })
        // app.post('/getToken',(req,res) => {
        //     const loggedToken = req.body;
        //     const token = jwt.sign(loggedToken,process.env.JWT_SECRET,{expiresIn:'5h'})
        //     res.send({token:token})
        // })

        //! Users Related API Here 
        app.post('/users', async (req, res) => {
            const newUser = req.body;
            const email = req.body.email;
            const query = { email: email }
            const existingUser = await userCollection.findOne(query)
            if (existingUser) {
                res.send('User already exists')
            }
            else {
                const result = await userCollection.insertOne(newUser);
                res.send(result)
            }
        })

        //! Product related api here 
        app.post('/products', async (req, res) => {
            const newUser = req.body;
            const result = await productCollection.insertOne(newUser);
            res.send(result)
        })

        app.get('/products', async (req, res) => {
            const cursor = productCollection.find();
            const result = await cursor.toArray()
            res.send(result)
        })

        //Latest product api 
        app.get('/latest-product', async (req, res) => {
            const cursor = productCollection.find().sort({ created_at: -1 }).limit(6);
            const result = await cursor.toArray()
            res.send(result)
        })

        app.get('/products/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: id }
            const result = await productCollection.findOne(query);
            res.send(result)
        })

        app.patch('/products/:id', async (req, res) => {
            const id = req.params.id;
            const updateProducts = req.body
            const query = { _id: new ObjectId(id) };
            const update = {
                $set: {
                    name: updateProducts.name,
                    email: updateProducts.email,
                }
            }
            const result = await productCollection.updateOne(query, update)
            res.send(result)
        })



        app.delete('/products/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };
            const result = await productCollection.deleteOne(query);
            res.send(result)
        })

        //! Bids Related API HERE 

        app.post('/bids', async (req, res) => {
            const newUser = req.body;
            const result = await bidsCollection.insertOne(newUser)
            res.send(result)
        })

        app.get('/bids',firebaseAuthorization, async(req,res) => {
            
            const email = req.query.email;
            const query = {};

            if(email){
              
                query.buyer_email = email;
            }

            if(email !== req.token_email){
                 return res.status(403).send({message:'UnAuthorize Access'})
            }

            const cursor = bidsCollection.find(query);
            const result = await cursor.toArray();
            res.send(result)
        })

   

       
        app.get('/bids/:id', async (req, res) => {
            
            const id = req.params.id;
            const query = { product: id };
            const cursor = bidsCollection.find(query).sort({ bid_price: -1 });
            const result = await cursor.toArray()
            res.send(result)
        })

       

        app.delete('/bids/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await bidsCollection.deleteOne(query)
            res.send(result)
        })





        // await client.db("admin").command({ ping: 1 });
        // console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }
    finally {

    }
}
run().catch(console.dir)

app.get('/', (req, res) => {
    res.send('smart server is running')
});

app.listen(port, () => {
    console.log('smart deals server running on ', port)
})