LOAD DATA INFILE 'C:/sqlite/graph.csv'
INTO TABLE mycar_data
FIELDS TERMINATED BY ','
ENCLOSED BY '\"'
LINES TERMINATED BY '\r\n'
IGNORE 1 ROWS
(id, mycar_speed, mycar_battery, mycar_color, mycar_encoder_or, mycar_encoder_ac, @created_at, check_time, user_name)
SET created_at = NULLIF(@created_at,'');
