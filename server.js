// Add this in server.js, after const app = express();
app.use(express.json()); // Lets Express read JSON
app.use(express.urlencoded({ extended: true })); // Lets Express read form data


const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://arpitkhokhar2006_db_user:arpitkhokhar2006_db_user@nivesha.n2q38mc.mongodb.net/?appName=Nivesha";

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
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);
// server.js

// GET Route: Shows the signup page
app.get('/signup', (req, res) => {
    res.render('SignUppage'); // Renders 'views/SignUppage.ejs'
});
// server.js

// First, import your User model at the top
const User = require('./models/User');

// POST Route: Handles the signup form data
app.post('/signup', async (req, res) => {
    try {
        // Get the email and password from the form
        const newUserData = {
            email: req.body.email,
            password: req.body.password
        };

        // Create a new user object
        const user = new User(newUserData);

        // Save it to the MongoDB database
        await user.save();

        console.log('New user created!');
        res.redirect('/login'); // Send the user to the login page

    } catch (error) {
        console.log('Error creating user:', error);
        res.redirect('/signup'); // Send them back to signup if it failed
    }
});
// server.js

// GET Route: Shows the dashboard
app.get('/dashboard', async (req, res) => {
    try {
        // Find a user in the database
        // (Note: A real app uses login/sessions. We'll just find one user for this example.)
        const user = await User.findOne({ email: "testuser@example.com" }); 

        if (user) {
            // If we found the user, render the dashboard
            // and pass the user's data into the EJS file
            res.render('Dashboard', { 
                userEmail: user.email, 
                userFunds: user.funds 
            });
        } else {
            res.send('User not found');
        }

    } catch (error) {
        res.send('Error loading dashboard');
    }
});
// server.js

// POST Route: Handles adding funds
app.post('/add-funds', async (req, res) => {

    // This is just a simple example
    const amountToAdd = 100; 

    // Find the user and add to their funds
    await User.findOneAndUpdate(
        { email: "testuser@example.com" }, // Find this user
        { $inc: { funds: amountToAdd } } // Increment their funds
    );

    res.redirect('/dashboard'); // Go back to the dashboard
});






