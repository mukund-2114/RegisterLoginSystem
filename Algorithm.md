# Algorithm for project

Here is the logic for how the register and login works.

1. Registration part:
- first the user opens the register page
- they see a form for username and password
- when they click submit, the app gets the username and password
- if any of them is empty, show an error message
- connect to the mongodb database
- check if the username is already in the database
- if it is, tell the user that the name is taken
- if it's not taken, hash the password so it's secure
- save the new user and password into the database
- tell the user registration is done so they can login now

2. Login part:
- user opens the login page
- they enter their username and password
- if fields are empty, show an error
- connect to database
- look for the username in the users collection
- if we can't find the username, show a login failed error
- if we find the user, compare the password they entered with the hashed password we saved before
- if it matches, show "Login successful!" message
- if it doesn't match, show login failed error

3. General flow:
The user starts at the main page and clicks either login or register. Depending on what they click, the frontend sends a request to the backend server API, which talks to the mongodb database and sends back if it worked or not.
