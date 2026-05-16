

INSERT INTO stations (station_code, city, state, platform_count) VALUES
('NDLS', 'New Delhi', 'Delhi', 16),
('MMCT', 'Mumbai Central', 'Maharashtra', 9),
('MAS', 'Chennai Central', 'Tamil Nadu', 15),
('HWH', 'Howrah', 'West Bengal', 23),
('SBC', 'Bengaluru', 'Karnataka', 10),
('BPL', 'Bhopal', 'Madhya Pradesh', 8),
('HYB', 'Hyderabad', 'Telangana', 12),
('PUNE', 'Pune', 'Maharashtra', 7),
('VSKP', 'Visakhapatnam', 'Andhra Pradesh', 9),
('MYS', 'Mysuru', 'Karnataka', 6);



INSERT INTO trains (train_number, train_name, train_type) VALUES
('12951', 'Mumbai Rajdhani', 'Rajdhani'),
('12001', 'Bhopal Shatabdi', 'Shatabdi'),
('12839', 'Chennai Mail', 'Superfast'),
('12627', 'Karnataka Express', 'Express'),
('12723', 'Telangana Express', 'Express');


INSERT INTO routes
(train_id, station_id, stop_number, arrival_time, departure_time, distance_from_src)
VALUES

-- Mumbai Rajdhani
(1, 2, 1, '17:00:00', '17:00:00', 0),
(1, 8, 2, '20:30:00', '20:40:00', 190),
(1, 6, 3, '03:00:00', '03:10:00', 780),
(1, 1, 4, '08:30:00', '08:30:00', 1384),

-- Bhopal Shatabdi
(2, 1, 1, '06:00:00', '06:00:00', 0),
(2, 6, 2, '10:00:00', '10:10:00', 700),
(2, 4, 3, '14:00:00', '14:00:00', 1450),

-- Chennai Mail
(3, 3, 1, '23:00:00', '23:00:00', 0),
(3, 7, 2, '07:00:00', '07:10:00', 630),
(3, 9, 3, '12:00:00', '12:10:00', 1100),
(3, 4, 4, '18:00:00', '18:00:00', 1661),

-- Karnataka Express
(4, 5, 1, '18:00:00', '18:00:00', 0),
(4, 10, 2, '21:00:00', '21:10:00', 140),
(4, 7, 3, '07:00:00', '07:10:00', 610),
(4, 1, 4, '11:30:00', '11:30:00', 2400),

-- Telangana Express
(5, 7, 1, '06:00:00', '06:00:00', 0),
(5, 6, 2, '11:00:00', '11:10:00', 730),
(5, 1, 3, '18:30:00', '18:30:00', 1670);


INSERT INTO coaches
(train_id, coach_number, class, total_seats)
VALUES

-- Train 1
(1, 'A1', '2A', 40),
(1, 'B1', '3A', 60),
(1, 'S1', 'SL', 72),

-- Train 2
(2, 'C1', 'CC', 70),
(2, 'A1', '2A', 40),

-- Train 3
(3, 'S1', 'SL', 72),
(3, 'B1', '3A', 60),

-- Train 4
(4, 'S1', 'SL', 72),
(4, 'A1', '2A', 40),

-- Train 5
(5, 'B1', '3A', 60),
(5, 'S1', 'SL', 72);



DELIMITER $$  --create a custom delimiter so mysql doesn't get confused by semicolons inside procedure

CREATE PROCEDURE seed_seats()
BEGIN

  DECLARE done INT DEFAULT FALSE; --DECLARE is used to declare a variable
  DECLARE coachId INT;
  DECLARE totalSeats INT;

  DECLARE seatCounter INT;

  DECLARE coachCursor CURSOR FOR
    SELECT coach_id, total_seats
    FROM coaches;

  DECLARE CONTINUE HANDLER FOR NOT FOUND --if not found then set done to true
    SET done = TRUE;   --when fetch cannot find any more rows, it sets done to true

  OPEN coachCursor;

  read_loop: LOOP --named loop for the entire process

    FETCH coachCursor INTO coachId, totalSeats;

    IF done THEN
      LEAVE read_loop;
    END IF;

    SET seatCounter = 1;

    WHILE seatCounter <= totalSeats DO

      INSERT INTO seats
      (coach_id, seat_number, berth_type)

      VALUES
      (
        coachId,
        seatCounter,

        CASE
          WHEN MOD(seatCounter, 4) = 0 THEN 'UB'
          WHEN MOD(seatCounter, 3) = 0 THEN 'MB'
          WHEN MOD(seatCounter, 2) = 0 THEN 'SL'
          ELSE 'LB'
        END
      );

      SET seatCounter = seatCounter + 1;

    END WHILE;

  END LOOP;

  CLOSE coachCursor;

END$$

DELIMITER ;

CALL seed_seats();

DROP PROCEDURE seed_seats;



INSERT INTO fares
(train_id, class, base_fare_per_km, class_multiplier, season_multiplier)
VALUES

(1, '2A', 1.5, 2.0, 1.0),
(1, '3A', 1.2, 1.5, 1.0),
(1, 'SL', 0.7, 1.0, 1.0),

(2, 'CC', 1.1, 1.2, 1.0),
(2, '2A', 1.4, 1.8, 1.0),

(3, 'SL', 0.5, 1.0, 1.0),
(3, '3A', 1.0, 1.4, 1.0),

(4, 'SL', 0.6, 1.0, 1.0),
(4, '2A', 1.5, 2.0, 1.0),

(5, '3A', 1.1, 1.5, 1.0),
(5, 'SL', 0.5, 1.0, 1.0);



INSERT INTO trains
(train_number, train_name, train_type)
VALUES

('12615', 'Grand Trunk Express', 'Superfast'),
('12759', 'Charminar Express', 'Express'),
('12245', 'Duronto Express', 'Duronto');


INSERT INTO routes
(train_id, station_id, stop_number, arrival_time, departure_time, distance_from_src)
VALUES

-- Train 6 : Grand Trunk Express
(6, 1, 1, '18:40:00', '18:40:00', 0),
(6, 6, 2, '04:00:00', '04:10:00', 700),
(6, 7, 3, '10:30:00', '10:40:00', 1450),
(6, 3, 4, '18:30:00', '18:30:00', 2180),

-- Train 7 : Charminar Express
(7, 3, 1, '17:30:00', '17:30:00', 0),
(7, 7, 2, '05:00:00', '05:10:00', 630),
(7, 5, 3, '13:00:00', '13:00:00', 1210),

-- Train 8 : Duronto Express
(8, 2, 1, '20:00:00', '20:00:00', 0),
(8, 6, 2, '03:30:00', '03:40:00', 780),
(8, 1, 3, '09:00:00', '09:00:00', 1384);



INSERT INTO coaches
(train_id, coach_number, class, total_seats)
VALUES

-- Grand Trunk Express
(6, 'A1', '2A', 40),
(6, 'B1', '3A', 60),
(6, 'S1', 'SL', 72),

-- Charminar Express
(7, 'B1', '3A', 60),
(7, 'S1', 'SL', 72),

-- Duronto Express
(8, 'A1', '2A', 40),
(8, 'B1', '3A', 60);



DELIMITER $$

CREATE PROCEDURE seed_more_seats()
BEGIN

  DECLARE done INT DEFAULT FALSE;
  DECLARE coachId INT;
  DECLARE totalSeats INT;
  DECLARE seatCounter INT;

  DECLARE coachCursor CURSOR FOR
    SELECT coach_id, total_seats
    FROM coaches
    WHERE coach_id > 11;

  DECLARE CONTINUE HANDLER FOR NOT FOUND
    SET done = TRUE;

  OPEN coachCursor;

  read_loop: LOOP

    FETCH coachCursor INTO coachId, totalSeats;

    IF done THEN
      LEAVE read_loop;
    END IF;

    SET seatCounter = 1;

    WHILE seatCounter <= totalSeats DO

      INSERT INTO seats
      (coach_id, seat_number, berth_type)

      VALUES
      (
        coachId,
        seatCounter,

        CASE
          WHEN MOD(seatCounter, 4) = 0 THEN 'UB'
          WHEN MOD(seatCounter, 3) = 0 THEN 'MB'
          WHEN MOD(seatCounter, 2) = 0 THEN 'SL'
          ELSE 'LB'
        END
      );

      SET seatCounter = seatCounter + 1;

    END WHILE;

  END LOOP;

  CLOSE coachCursor;

END$$

DELIMITER ;

CALL seed_more_seats();

DROP PROCEDURE seed_more_seats;


INSERT INTO fares
(train_id, class, base_fare_per_km, class_multiplier, season_multiplier)
VALUES

-- Grand Trunk Express
(6, '2A', 1.6, 2.0, 1.0),
(6, '3A', 1.2, 1.5, 1.0),
(6, 'SL', 0.6, 1.0, 1.0),

-- Charminar Express
(7, '3A', 1.1, 1.5, 1.0),
(7, 'SL', 0.5, 1.0, 1.0),

-- Duronto Express
(8, '2A', 1.7, 2.2, 1.0),
(8, '3A', 1.3, 1.6, 1.0);