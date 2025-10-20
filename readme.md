# WhatsApp clone (Backend)
A real-time chatting application built with **MERN stack** + **Socket.io**.
## 🚀 Features
- Real-time messaging
- Online/offline status
- JWT authentication
- MongoDB database
- One Device Login

## API Docs

### Create User Route **/user/createuser**

Creates a new user in the Application client can send request in the body like this 

```
{
    fullname:"Mr saif",
    username:"Saif_00749",
    email:"Saif@saif.com",
    password:"abx@123"
}
```
the backend store this data in the MongoDB database after hashing the password like this 
```
"$2b$10$tAGLRsALaFmKA4.vaJJXmO8ZdbzcC90iK/43yqW0boPZBM/XvRZTa"
```
and return response like this with status code **201** and a **JWT Token** which can be stored in Frontend localstorage
```
{
  "success": true,
  "message": "user sucessfully created",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySUQiOiI2OGUwZWI3YTY4MTAzYTA3YzM0MTA3MDAiLCJpYXQiOjE3NTk1NzA4MTB9.6g74rxpiTjvwEa3AeRVozMiCmestxeOsjFes5Xps2r8",
  "user": {
    "id": "68e0eb7a68103a07c3410700",
    "fullname": "Mr Saif",
    "username": "saif_00749",
    "email": "saif@celia.com",
    "profilePic": "default",
    "bio": "Hey there! I am using ChatApp 🚀",
    "lastSeen": "2025-10-04T09:40:10.105Z"
  }
}
```
But if a User tries to create an account wih a Email that already exist in the Database get an error with errorcode **0** 
```
{
  "success": false,
  "erros": [
    "Email Already exists"
  ],
  "errorcode": 0
}
```
else if the user tries with a different Email but uses a username that is already in the database get an error with errorcode **456** and Sugested username 

```
{
  "success": false,
  "message": "Username already exists",
  "suggestions": [
    "Saif_00749_86 ",
    "Saif_00749_347 ",
    "Saif_00749_673 "
  ],
  "errorcode": 456
}
```
### Login Route **/user/authuser**
