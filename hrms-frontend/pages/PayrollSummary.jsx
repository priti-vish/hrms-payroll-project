import { useEffect, useState } from "react"
import { Header } from "../components/Header";
import { NavBar } from "../components/NavBar";
import ProfilePhoto from '../src/assets/images/profile-1.jpg'
import ExportImg from '../src/assets/icons/export.svg'
import './PayrollSummary.css'
import { SearchBar } from "../components/SearchBar";
import { IconButton } from "../components/IconButton";

export function PayrollSummary() {

    const [payrollEmployee, setPayrollEmployee] = useState([])
    const [searchValue, setSearchValue] = useState([])

    useEffect(() => {
        fetch('http://localhost:3000/payrollsummary')
            .then(res => res.json())
            .then(data => {
                console.log(data);

                setPayrollEmployee(data)
            })
    }, [])
    return (
        <>
            <title>Salary Process</title>

            <div className="app-layout">
                <NavBar />
                <main>
                    <Header employeename="Priya" designation="HR Manager" profileImage={ProfilePhoto} />

                    {/* /* Payroll  code starts from here in sections */}
                    <section className="payroll-summary">

                        <div className="payroll-filter">
                            <SearchBar placeholder={"Enter employee code or name to earch"} searchValue={searchValue} setSearchValue={setSearchValue} />
                            <IconButton imageSrc={ExportImg} btnName={"Export Report"} textPosition={"right"} handleFunction={() => { }} />
                        </div>

                        <div>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Sr.no </th>
                                        <th>Employee Code </th>
                                        <th>Employee Name </th>
                                        <th>Month - Year </th>
                                        <th>Total days </th>
                                        <th>Absent days </th>
                                        <th>Present days </th>
                                        <th>Gross Salary</th>
                                        <th>Total Allowance </th>
                                        <th>Total Deduction </th>
                                        <th>Net Paid </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {payrollEmployee.map((emp, index) => {

                                        const months = [
                                            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
                                            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
                                        ];


                                        return (



                                            <tr key={emp.employee_id} >
                                                <td>{index + 1}</td>
                                                <td>{emp.employee_code}</td>
                                                <td>{emp.employee_name}</td>
                                                <td>{(months[emp.mnth -1])
                                                    + "-" + emp.yr}</td>
                                                <td>{emp.total_days}</td>
                                                <td>{emp.absent_days}</td>
                                                <td>{(emp.total_days - emp.absent_days)}</td>
                                                <td>{emp.monthly_gross}</td>
                                                <td>{emp.total_allowance}</td>
                                                <td>{emp.total_deduction}</td>
                                                <td>{emp.net_paid}</td>
                                            </tr>

                                        )
                                    }

                                    )}
                                </tbody>

                            </table>

                        </div>

                    </section>
                </main>

            </div >
        </>
    )
}