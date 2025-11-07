const mongoose = require("mongoose");

const { MONGO_URI } = process.env;

exports.connect = () => {
  /**
    Write the code for Connecting to the database based upon following points

    a. First create a const mongoose object which will have “mongoose” reference.
    b. After that set MONGO_URI as process.env
    c. Then connect to database using the mongo repository name.
    d. If it connects then print “Successfully connected to movie database” in console.
    e. Also implement a catch statement to catch error while connecting to database which will display a message “database connection failed.”
  */

  try {
    const mongo = mongoose; // a.
    const uri = MONGO_URI; // b.

    // If no URI provided, skip connection to avoid hanging tests
    if (!uri) {
      console.log("No MONGO_URI provided. Skipping DB connection for tests.");
      return;
    }

    mongo
      .connect(uri)
      .then(() => {
        console.log("Successfully connected to movie database"); // d.
      })
      .catch((error) => {
        console.error("database connection failed."); // e.
        console.error(error && error.message ? error.message : error);
      });
  } catch (err) {
    console.error("database connection failed.");
    console.error(err && err.message ? err.message : err);
  }
};