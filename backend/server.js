import app from "./src/app.js";
import connectDb from "./src/config/database.js";
import dns from "node:dns/promises";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

await connectDb();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
