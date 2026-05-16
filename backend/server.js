require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./src/config/db');

const authRoutes = require('./src/routes/auth.routes');
const trainRoutes = require('./src/routes/train.routes');
const bookingRoutes = require('./src/routes/booking.routes');
const fareRoutes = require('./src/routes/fare.routes');
const adminRoutes = require('./src/routes/admin.routes');

const app = express();

app.use(cors({
  origin: ['http://localhost:5173'],//only request from this origin is allowed, otherwise blocked,array because you can enter multiple origins
  credentials: true //to allow cookies,browser memory given by server
}));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/trains', trainRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/fare', fareRoutes);
app.use('/api/admin', adminRoutes);

app.get('/api/stations', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM stations');//MYSQL returns [rows,fields] we only need rows so destructure them using [] ,fields is metadata about table like column names types etc
    res.json({ success: true, stations: rows });
    //why succes:true? Lets frontend easily check:if(data.success)Useful for consistent responses.
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
