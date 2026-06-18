# User Manual

## How to deploy the server
1. Make sure you have Node.js and MongoDB installed on your computer first.
2. Open your terminal or command prompt and go to this project folder.
3. Run `npm install` to get all the required packages (like express and mongoose).
4. Run `npm start` to turn on the server.
5. You should see a message saying it connected to mongodb and the server is running on port 3000.

## How to access the app
1. Once the server is running from the steps above, open your web browser (like Chrome).
2. Go to the address: http://localhost:3000/
3. You will see the main page where you can pick to register or login.

## Requirements we met
- Registration saved in MongoDB: Yes, and we hash the password before saving.
- Login matches MongoDB credentials: Yes, it checks the database to verify.
- Save and retrieve data: Yes, using Mongoose.
- Server side program: Yes, built using Node and Express.
- Client side interface: Yes, built with HTML and CSS with dark mode.
- Tested for bugs: Yes, added try/catch blocks to handle errors and show messages if login is wrong.

## How to use it
1. Open the app at http://localhost:3000
2. Click "Register new account" first.
3. Type in a username and a password and hit submit. It will tell you if it worked or if the username is already taken.
4. Go back and click "Login to your account"
5. Type the same username and password you just made.
6. If it's right, it will say login successful. If it's wrong it will give an error.

*(Note: please imagine the screenshots here showing the dark mode forms and the green/red success and error messages).*

## Troubleshooting
- If it says MongoDB connection error, make sure your mongodb background service is actually running.
- If it says address already in use, it means port 3000 is taken, so you might need to change it in the server.js file.
- If the page looks plain white, make sure you ran `npm start` and didn't just double click the html file, because the css needs the server to load properly.
