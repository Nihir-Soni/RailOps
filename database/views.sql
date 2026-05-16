CREATE VIEW v_seat_availability AS
  SELECT
    t.train_id,
    t.train_number,
    t.train_name,
    c.class,
    COUNT(CASE WHEN s.is_available = TRUE  THEN 1 END) AS available_seats,
    COUNT(CASE WHEN s.is_available = FALSE THEN 1 END) AS booked_seats,
    COUNT(*)                                              AS total_seats
  FROM trains t
  JOIN coaches c ON t.train_id  = c.train_id
  JOIN seats  s ON c.coach_id  = s.coach_id
  GROUP BY t.train_id, t.train_number, t.train_name, c.class;
