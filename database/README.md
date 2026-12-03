# MongoDB

The backend uses MongoDB database `little_loom` by default.

Default local connection:

`mongodb://127.0.0.1:27017/little_loom`

Set `MONGODB_URI` in `backend/.env` when using MongoDB Atlas or another MongoDB server. Mongoose creates the application collections from the schemas in `backend/models/`.
