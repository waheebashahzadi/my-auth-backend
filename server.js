import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import configs from "./src/config/config.js";

connectDB();

app.listen(configs.PORT, () => {
  console.log(`Server is running on port ${configs.PORT}`);
});