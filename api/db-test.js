
const pool = require("./db");

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    const result = await pool.query(
      "SELECT NOW() AS database_time, current_database() AS database_name"
    );

    return res.status(200).json({
      success: true,
      message: "Neon database connection successful",
      database: result.rows[0].database_name,
      time: result.rows[0].database_time
    });
  } catch (error) {
    console.error("Database connection test failed:", error.message);

    return res.status(500).json({
      success: false,
      message: "Database connection failed"
    });
  }
};
