import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllstudent } from "../../Redux/Slice/studentslice";

const Allstudent = () => {
    const {error,isLoading,poststuent} = useSelector((state)=>state.student)
    console.log("All student",poststuent)
    const dispatch = useDispatch()
     useEffect(()=>{
         dispatch(getAllstudent())
     },[dispatch])
  return (

    <div>
      <div className="container mt-4">
        <h3>Student List</h3>

        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Name</th>
              <th>Semister</th>
              <th>University</th>
              <th>Subject</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {poststuent && poststuent.length > 0 ? (
              poststuent.map((student) => (
                <tr key={student._id}>
                  <td>{student.name}</td>
                  <td>{student.semister}</td>
                  <td>{student.univercity}</td>
                  <td>{student.subject}</td>
                  <td>{student.phone}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(student._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No Students Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Allstudent;
