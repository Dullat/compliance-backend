import app from "./app.js";
import connectDb from "./db/connectDb.js";
import qClient from "./db/quadrand.connect.js";

const startServer = async () => {
  try {
    await connectDb();
    app.listen(5000, () =>
      console.log("Service runing at: http://localhost:5000"),
    );
  } catch (err) {
    console.log("Error occured:", err);
  }
};

startServer();
