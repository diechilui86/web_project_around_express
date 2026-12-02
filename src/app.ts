import express from "express";
import router from "./routes/index.js";
import handleError from "./middleware/errors.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(handleError);
app.use(router);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
