# User Manual

## Deployment Instructions
1. Install Node.js and MongoDB on your computer.
2. Open terminal in this folder and run `npm install`.
3. Run `npm start` to start the server. 

## Access Instructions
1. Open your web browser.
2. Go to `http://localhost:3000/`.

## Requirements Met and Unmet
- **Met:** 
  - Uses Node.js and MongoDB.
  - Users are categorized as Manager and Normal.
  - Normal users can view and update their own profile.
  - Managers can view and update their own profile, plus they have a dashboard to view, add, update, and delete all users.
- **Unmet:** 
  - None.

## How to use the application
**1. Register**
- Click "Create New Account".
- Enter a username, email, full name, password, and pick a role.
- Click submit.
*[Add screenshot of Register page here]*

**2. Login**
- Go back to the main page and click "Login to Account".
- Enter your username and password.
- Click login.
*[Add screenshot of Login page here]*

**3. Normal Profile**
- If you are a normal user, you will see your profile.
- You can change your email, name, or password here.
*[Add screenshot of Profile page here]*

**4. Manager Dashboard**
- If you are a manager, you will see a list of all users.
- You can use the buttons to edit or delete users, or add new ones.
*[Add screenshot of Dashboard page here]*

## Troubleshooting
- If it says "MongoDB connection error", make sure MongoDB is running on your computer.
- If it says "Address already in use", port 3000 is taken.
- Make sure to use the website through `localhost:3000` and not by double-clicking the HTML files directly.
