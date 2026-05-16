CREATE TABLE stations (
  station_id INT AUTO_INCREMENT PRIMARY KEY,
  station_code VARCHAR(10) NOT NULL UNIQUE,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(100),
  platform_count INT DEFAULT 1
);

CREATE TABLE trains (
  train_id INT AUTO_INCREMENT PRIMARY KEY,
  train_number VARCHAR(10) NOT NULL UNIQUE,
  train_name VARCHAR(100) NOT NULL,
  train_type VARCHAR(50)
);

CREATE TABLE routes (
  route_id INT AUTO_INCREMENT PRIMARY KEY,
  train_id INT NOT NULL,
  station_id INT NOT NULL,
  stop_number INT NOT NULL,
  arrival_time TIME,
  departure_time TIME,
  distance_from_src DECIMAL(10,2) DEFAULT 0,
  FOREIGN KEY (train_id) REFERENCES trains(train_id),
  FOREIGN KEY (station_id) REFERENCES stations(station_id)
);

CREATE TABLE coaches (
  coach_id INT AUTO_INCREMENT PRIMARY KEY,
  train_id INT NOT NULL,
  coach_number VARCHAR(10) NOT NULL,
  class VARCHAR(5) NOT NULL,
  total_seats INT NOT NULL,
  FOREIGN KEY (train_id) REFERENCES trains(train_id)
);

CREATE TABLE seats (
  seat_id INT AUTO_INCREMENT PRIMARY KEY,
  coach_id INT NOT NULL,
  seat_number INT NOT NULL,
  berth_type VARCHAR(5),
  is_available BOOLEAN DEFAULT TRUE,
  FOREIGN KEY (coach_id) REFERENCES coaches(coach_id)
);

CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  phone VARCHAR(20),
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'passenger'
);

CREATE TABLE bookings (
  booking_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  pnr_number VARCHAR(20) NOT NULL UNIQUE,
  train_id INT NOT NULL,
  journey_date DATE NOT NULL,
  src_station_id INT NOT NULL,
  dst_station_id INT NOT NULL,
  total_fare DECIMAL(10,2),
  status VARCHAR(20) DEFAULT 'CNF',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (train_id) REFERENCES trains(train_id),
  FOREIGN KEY (src_station_id) REFERENCES stations(station_id),
  FOREIGN KEY (dst_station_id) REFERENCES stations(station_id)
);

CREATE TABLE passengers (
  passenger_id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  seat_id INT,
  name VARCHAR(100) NOT NULL,
  age INT NOT NULL,
  gender VARCHAR(10),
  status VARCHAR(20) DEFAULT 'CNF',
  FOREIGN KEY (booking_id) REFERENCES bookings(booking_id),
  FOREIGN KEY (seat_id) REFERENCES seats(seat_id)
);

CREATE TABLE waitlist (
  waitlist_id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  train_id INT NOT NULL,
  journey_date DATE NOT NULL,
  class VARCHAR(5) NOT NULL,
  waitlist_number INT NOT NULL,
  FOREIGN KEY (booking_id) REFERENCES bookings(booking_id),
  FOREIGN KEY (train_id) REFERENCES trains(train_id)
);

CREATE TABLE fares (
  fare_id INT AUTO_INCREMENT PRIMARY KEY,
  train_id INT NOT NULL,
  class VARCHAR(5) NOT NULL,
  base_fare_per_km DECIMAL(10,2) NOT NULL,
  class_multiplier DECIMAL(5,2) DEFAULT 1.0,
  season_multiplier DECIMAL(5,2) DEFAULT 1.0,
  FOREIGN KEY (train_id) REFERENCES trains(train_id)
);

CREATE TABLE cancellations (
  cancel_id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  cancelled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  refund_amount DECIMAL(10,2),
  reason VARCHAR(255),
  FOREIGN KEY (booking_id) REFERENCES bookings(booking_id)
);

CREATE TABLE train_schedule (
  schedule_id INT AUTO_INCREMENT PRIMARY KEY,
  train_id INT NOT NULL,
  journey_date DATE NOT NULL,
  status VARCHAR(20) DEFAULT 'ON_TIME',
  available_seats INT,
  FOREIGN KEY (train_id) REFERENCES trains(train_id)
);
