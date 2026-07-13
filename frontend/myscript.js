function showCourses(){
  fetch("http://localhost:8081/courses")
  .then((response)=>response.json())
  .then((courses)=>{
    const dataTable=document.getElementById("courseTable")
    courses.forEach(course => {
      var row=`<tr>
      <td>${course.courseId}</td>
      <td>${course.courseName}</td>
      <td>${course.trainer}</td>
      <td>${course.durationInWeeks}</td>
      </tr>`;
      dataTable.innerHTML+=row;
    });
  })
}

function showEnrolledCourses(){
  fetch("http://localhost:8081/courses/enrolled")
  .then((response)=>response.json())
  .then((student)=>{
    const dataTable=document.getElementById("enrolledTable")
    student.forEach(students => {
      var row=`<tr>
      <td>${students.name}</td>
      <td>${students.emailId}</td>
      <td>${students.courseName}</td>
      </tr>`;
      dataTable.innerHTML+=row;
    });
  })
}