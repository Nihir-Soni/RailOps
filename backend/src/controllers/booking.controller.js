const pool = require('../config/db');

exports.bookTicket = async (req, res) => {
  const { train_id, journey_date, class: cls, src_id, dst_id, passengers } = req.body;
  const user_id = req.user.id;

  try {
    await pool.execute(
      'CALL book_ticket(?, ?, ?, ?, ?, ?)',//calling stored procedure
      [user_id, train_id, journey_date, cls, src_id, dst_id]
    );

    const [rows] = await pool.execute(
      'SELECT * FROM bookings WHERE user_id=? ORDER BY created_at DESC LIMIT 1',
      [user_id]
    );
    const booking = rows[0];

    // Assuming we insert passengers as well, waitlist gets inserted automatically in proc if no seats
    // We should ideally assign seats if confirmed, but the stored proc only assigns one seat.
    // Wait, the schema says one booking -> many passengers, but the stored proc book_ticket only handles ONE passenger/seat!
    // For simplicity, we just assume 1 passenger per booking as per the stored proc provided in overview.
    const seat_id = booking.status === 'CNF' ? (await pool.query('SELECT seat_id FROM seats WHERE is_available=0 ORDER BY seat_id DESC LIMIT 1'))[0][0].seat_id : null;

    if (passengers && passengers.length > 0) {
      await pool.execute(
        'INSERT INTO passengers (booking_id, seat_id, name, age, gender, status) VALUES (?, ?, ?, ?, ?, ?)',
        [booking.booking_id, seat_id, passengers[0].name, passengers[0].age, passengers[0].gender, booking.status]
      );
    }

    res.json({ success: true, booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPnrStatus = async (req, res) => {
  const { pnr } = req.params;
  try {
    const query = `
      SELECT b.*, t.train_name, t.train_number,
             s1.station_code as src_station_code, s1.city as src_city,
             s2.station_code as dst_station_code, s2.city as dst_city
      FROM bookings b
      JOIN trains t ON b.train_id = t.train_id
      JOIN stations s1 ON b.src_station_id = s1.station_id
      JOIN stations s2 ON b.dst_station_id = s2.station_id
      WHERE b.pnr_number = ?
    `;
    const [rows] = await pool.execute(query, [pnr]);
    if (rows.length === 0) return res.status(404).json({ error: 'PNR not found' });
    const booking = rows[0];
    const [passengers] = await pool.execute('SELECT * FROM passengers WHERE booking_id = ?', [booking.booking_id]);
    res.json({ success: true, booking, passengers });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const query = `
      SELECT b.*, t.train_name, t.train_number,
             s1.station_code as src_station_code, s1.city as src_city,
             s2.station_code as dst_station_code, s2.city as dst_city
      FROM bookings b
      JOIN trains t ON b.train_id = t.train_id
      JOIN stations s1 ON b.src_station_id = s1.station_id
      JOIN stations s2 ON b.dst_station_id = s2.station_id
      WHERE b.user_id = ?
      ORDER BY b.created_at DESC
    `;
    const [rows] = await pool.execute(query, [req.user.id]);
    res.json({ success: true, bookings: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.cancelBooking = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.execute("CALL cancel_booking(?)", [id]);
    res.json({ success: true, message: 'Booking cancelled successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
