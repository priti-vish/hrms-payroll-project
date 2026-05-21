import { ProfileImg } from "../components/ProfileImg";
import ProfilePhoto from '../src/assets/images/profile-1.jpg'
import './TabularData.css'
import { useNavigate } from "react-router-dom";


export function TabularData({ employeeData, setEmployeeData }) {
    const navigate = useNavigate()

    function HandleDeleteEmp(empId) {
        fetch(`http://localhost:3000/delete/${empId}`, { method: "DELETE" })
            .then(response => response.json())
            .then(data => {
                if (data.message === "Employee deleted successfully") {
                    alert("Employee deleted successfully")
                    setEmployeeData(prev => prev.filter(emp => emp.employee_id !== empId))
                }
                if (data.message === "Employee not found") {
                    alert("Employee not found")
                }


            })
        // setEmployeeData(prev => prev.filter(emp => emp.employee_id !== empId))
    }



    return (
        <>
            <table>
                {/* <!-- Headers of the table --> */}
                <thead>
                    <tr>
                        <th>EMPLOYEE</th>
                        <th>EMPLOYEE ID</th>
                        <th>DEPARTMENT</th>
                        <th>DESIGNATION</th>
                        <th>STATUS</th>
                        <th>SALARY</th>
                        <th>ACTIONS</th>
                    </tr>
                </thead>
                {/* <!-- body of the table --> */}

                <tbody>


                    {

                        (employeeData.length <= 0 ? (<tr><td colSpan={7} className="no-data">No employee found</td></tr>) : employeeData.map((employee) => {

                            const annualSalary = (Number(employee.basic || 0)
                                + Number(employee.hra || 0)
                                + Number(employee.special_allowance || 0)) * 12

                            return (<tr key={employee.employee_id}>
                                <td>

                                    <div className="employee-info">
                                        <ProfileImg profileImage={ProfilePhoto} />
                                        <div>{employee.employee_name}</div>
                                    </div>

                                </td>
                                <td>{employee.employee_code}</td>
                                <td>{employee.department}</td>
                                <td>{employee.designation}</td>
                                <td>{employee.employee_status === 0 ? "Left" : "Active"}</td>
                                <td>{annualSalary}</td>
                                <td><button
                                    onClick={() => (navigate(`/addemployee?id=${employee.employee_id}`))}
                                >Edit</button>
                                    <button onClick={() => { HandleDeleteEmp(employee.employee_id) }}>Delete</button></td>
                            </tr>)
                        }))


                    }


                </tbody>
            </table>

        </>
    );
}

