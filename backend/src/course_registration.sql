create database course_reg_sym;
use course_reg_sym;
show tables;
desc course;
desc course_registry;
insert into course(course_id,course_name,duration_in_weeks,trainer)
values("1","Java Essentials",3,"Thomas"),
("2","Python for ML",4,"Sathiya"),
("3","Spring Boot",4,"Alcie");
select * from course;




