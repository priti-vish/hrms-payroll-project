
import { useNavigate } from 'react-router-dom';
import './NavBar.css'

export function NavBar(){

    const navigate = useNavigate()
    return (
        <>
         <nav>
            <div className="side-bar-logo"><img src="hr-logo.svg" alt="" /><span>HRMS Pro</span></div>
            <div className="vertical-divider"></div>
            <ul>
                <li onClick={() =>{navigate('/homedashboard')}}><img src="dashboard.svg" alt="" /><span>
                        Dashboard
                    </span></li>
                <li onClick={()=>{navigate('/')}}><img src="employees.svg" alt="" /><span>
                        Employees
                    </span></li>
                <li onClick={()=>{navigate('/')}}><img src="attendance.svg" alt="" /><span>
                        Attendance
                    </span></li>
                <li onClick={()=>{navigate('/processpayroll')}}><img src="payroll.svg" alt="" />Payroll</li>
                <li onClick={()=>{navigate('/payrollsummary')}} ><img src="reports.svg" alt="" /><span>
                        Reports
                    </span></li>
                <li><img src="settings.svg" alt="" /><span>
                        Settings
                    </span></li>
            </ul>
        </nav></>
    );
}