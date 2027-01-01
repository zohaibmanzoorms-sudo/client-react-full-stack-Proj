// import {useState} from 'react';


// export default function Home(){
//     const [students, setStudents]  = useState([]);
//     fetch('http://localhost:3000/students')
//     .then((res) => res.json()   )
//     .then((data)=> {
//          console.log("the data we recieved from server is :",data);
//         setStudents(data)
//     }
//     )
//     return(
//         <div>
//             { 
//                 students.map((student,index)=>
//                     <ul>
//                         <li>{student.name}</li>
//                         <li>{student.email}</li>
//                         <li>{student.course}</li>
//                         <li>{student.score}</li>
//                     </ul>
//                 )
//             }
//         </div>

//     )
// }