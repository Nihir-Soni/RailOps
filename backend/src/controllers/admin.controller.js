const pool = require('../config/db');

exports.getAnalytics = async (req, res) => {
  try {
    const [bookings] = await pool.query('SELECT COUNT(*) as total_bookings, SUM(total_fare) as total_revenue FROM bookings WHERE status != "CANCELLED"');
    const [cancellations] = await pool.query('SELECT COUNT(*) as total_cancellations FROM bookings WHERE status = "CANCELLED"');
    res.json({
      success: true,
      analytics: {
        total_bookings: bookings[0].total_bookings,
        total_revenue: bookings[0].total_revenue || 0,
        cancellations: cancellations[0].total_cancellations
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBookings = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM bookings ORDER BY created_at DESC');
    res.json({ success: true, bookings: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createTrain = async (req, res) => {
  const { train_number, train_name, train_type } = req.body;
  try {
    const [result] = await pool.execute(
      'INSERT INTO trains (train_number, train_name, train_type) VALUES (?, ?, ?)',
      [train_number, train_name, train_type]
    );
    res.json({ success: true, train_id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateTrain = async (req, res) => {
  const { id } = req.params;
  const { train_number, train_name, train_type } = req.body;
  try {
    await pool.execute(
      'UPDATE trains SET train_number = ?, train_name = ?, train_type = ? WHERE train_id = ?',
      [train_number, train_name, train_type, id]
    );
    res.json({ success: true, message: 'Train updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
