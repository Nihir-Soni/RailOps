const pool = require('../config/db');

exports.calculateFare = async (req, res) => {
  const { src, dst, train_id, class: cls } = req.query;
  try {
    const [rows] = await pool.execute(
      `SELECT (r_dst.distance_from_src - r_src.distance_from_src)
           * f.base_fare_per_km * f.class_multiplier * f.season_multiplier AS fare
       FROM routes r_src, routes r_dst, fares f
       WHERE r_src.train_id = ? AND r_src.station_id = ?
         AND r_dst.train_id = ? AND r_dst.station_id = ?
         AND f.train_id = ? AND f.class = ?`,
      [train_id, src, train_id, dst, train_id, cls]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Fare config not found' });
    res.json({ success: true, fare: rows[0].fare });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
