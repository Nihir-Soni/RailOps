DELIMITER $$
CREATE PROCEDURE book_ticket(
  IN p_user_id    INT,      -- IN means input parameters ,procedure receives values from backend
  IN p_train_id   INT,
  IN p_journey_date DATE,
  IN p_class      VARCHAR(5),
  IN p_src_id     INT,
  IN p_dst_id     INT
)
BEGIN
  DECLARE v_pnr     VARCHAR(10);
  DECLARE v_seat_id INT DEFAULT NULL;
  DECLARE v_fare    DECIMAL(10,2);

  START TRANSACTION;  --start transaction to ensure atomicity ,if one fails whole thing fails

  -- 1. Generate unique PNR (10-digit number)
  SET v_pnr = LPAD(FLOOR(1000000000 + RAND() * 9000000000), 10, '0'); --FLOOR removes decimal part,LPAD adds zeros at the begining if needed 

  -- 2. Lock first available seat FOR UPDATE (prevents race condition)
  SELECT s.seat_id INTO v_seat_id
    FROM seats s
    JOIN coaches c ON s.coach_id = c.coach_id
    WHERE c.train_id = p_train_id
      AND c.class    = p_class
      AND s.is_available = TRUE
    ORDER BY s.seat_id
    LIMIT 1 FOR UPDATE;  --FOR UPDATE locks the row so no other transaction can access it,controls race condition and concurrent booking

  -- 3. Calculate fare dynamically from fares table
  SELECT (r_dst.distance_from_src - r_src.distance_from_src)
           * f.base_fare_per_km * f.class_multiplier
           * f.season_multiplier
    INTO v_fare
    FROM routes r_src, routes r_dst, fares f
    WHERE r_src.train_id  = p_train_id
      AND r_src.station_id = p_src_id
      AND r_dst.train_id  = p_train_id
      AND r_dst.station_id = p_dst_id
      AND f.train_id = p_train_id
      AND f.class    = p_class;

  -- 4. Insert booking record
  INSERT INTO bookings
    (user_id, pnr_number, train_id, journey_date,
     src_station_id, dst_station_id, total_fare, status)
  VALUES
    (p_user_id, v_pnr, p_train_id, p_journey_date,
     p_src_id, p_dst_id, v_fare,
     IF(v_seat_id IS NULL, 'WL', 'CNF'));

  -- 5a. Confirmed path — lock the seat
  IF v_seat_id IS NOT NULL THEN
    UPDATE seats SET is_available = FALSE WHERE seat_id = v_seat_id;
  ELSE
    -- 5b. Waitlist path — insert into waitlist queue
    INSERT INTO waitlist (booking_id, train_id, journey_date, class, --LAST_INSERT_ID() gets last inserted booking
      waitlist_number)
    SELECT LAST_INSERT_ID(), p_train_id, p_journey_date, p_class, --COALESCE(MAX(waitlist_number), 0) + 1 ensures waitlist number is always greater than the previous one
      COALESCE(MAX(waitlist_number), 0) + 1
    FROM waitlist
    WHERE train_id = p_train_id
      AND journey_date = p_journey_date
      AND class = p_class;
  END IF;

  COMMIT;
END$$

CREATE PROCEDURE cancel_booking(IN p_booking_id INT)
BEGIN
  DECLARE v_next_booking INT;
  DECLARE v_freed_seat INT;
  DECLARE v_train_id INT;
  DECLARE v_journey_date DATE;
  DECLARE v_status VARCHAR(20);

  START TRANSACTION;

  SELECT status, train_id, journey_date INTO v_status, v_train_id, v_journey_date
  FROM bookings WHERE booking_id = p_booking_id;

  IF v_status != 'CANCELLED' THEN
    UPDATE bookings SET status = 'CANCELLED' WHERE booking_id = p_booking_id;
    
    IF v_status = 'CNF' THEN
      SELECT seat_id INTO v_freed_seat
      FROM passengers
      WHERE booking_id = p_booking_id AND status = 'CNF'
      LIMIT 1;

      IF v_freed_seat IS NOT NULL THEN
        UPDATE seats SET is_available = TRUE WHERE seat_id = v_freed_seat;

        SELECT booking_id INTO v_next_booking
        FROM waitlist
        WHERE train_id = v_train_id AND journey_date = v_journey_date
        ORDER BY waitlist_number LIMIT 1;

        IF v_next_booking IS NOT NULL THEN
          UPDATE passengers SET status = 'CNF', seat_id = v_freed_seat WHERE booking_id = v_next_booking;
          UPDATE bookings SET status = 'CNF' WHERE booking_id = v_next_booking;
          UPDATE seats SET is_available = FALSE WHERE seat_id = v_freed_seat;
          DELETE FROM waitlist WHERE booking_id = v_next_booking;
        END IF;
      END IF;
    ELSEIF v_status = 'WL' THEN
      DELETE FROM waitlist WHERE booking_id = p_booking_id;
    END IF;
    
    UPDATE passengers SET status = 'CANCELLED', seat_id = NULL WHERE booking_id = p_booking_id;

  END IF;

  COMMIT;
END$$
DELIMITER ;
