const pool = require('../config/db');

exports.searchTrains = async (req, res) => {
  const { src, dst, date, class: cls } = req.query;
  try {
    const [rows] = await pool.execute(
      `SELECT v.* FROM v_seat_availability v
       JOIN routes r1 ON v.train_id = r1.train_id
       JOIN routes r2 ON v.train_id = r2.train_id
       WHERE r1.station_id = ? AND r2.station_id = ?
         AND r1.stop_number < r2.stop_number
         AND v.class = ?`,
      [src, dst, cls]
    );
    res.json({ success: true, trains: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getRoute = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.execute(
      `SELECT r.*, s.station_code, s.city FROM routes r
       JOIN stations s ON r.station_id = s.station_id
       WHERE r.train_id = ? ORDER BY r.stop_number ASC`,
      [id]
    );
    res.json({ success: true, route: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAvailability = async (req, res) => {
  const { id } = req.params;
  const { date, class: cls } = req.query;
  try {
    const [rows] = await pool.execute(
      `SELECT * FROM v_seat_availability WHERE train_id = ? AND class = ?`,
      [id, cls]
    );
    res.json({ success: true, availability: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllTrains = async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM trains ORDER BY train_number ASC');
    res.json({ success: true, trains: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
