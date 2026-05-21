import { useState } from "react";
import { Header } from "../components/Header";
import { InputField } from "../components/InputField";
import { NavBar } from "../components/NavBar";
import ProfilePhoto from '../src/assets/images/profile-1.jpg'
import './ProcessPayroll.css'
import { Navigate, useNavigate } from "react-router-dom";


export function ProcessPayroll({ employeeData }) {

    const [totalDays, setTotalDays] = useState(30)
    const [weekOff, setWeekOff] = useState(5)
    const [showEmpData, setShowEmpData] = useState(false)
    const [absentDays, setAbsentDays] = useState({})
    const [month, setMonth] = useState("01")
    const [year, setYear] = useState("2026")

    const navigate = useNavigate()


    const processPayroll = () => {
        setShowEmpData(true)
    }

    const submitAbsentDays = () => {
        fetch('http://localhost:3000/processpayroll', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                mnth: month,
                year: year,
                totalDays: totalDays,
                weekOff: weekOff,
                absentDays: absentDays
            })
        }).then(res => {
            if (res.status === 200) {
                navigate('/payrollsummary')
            }
            return res.json()
        })
            .then(data => {
                console.log(data)

            }).catch(err => {
                console.error("Error: ", err);
            })

    }

    return (
        <>
            <title>Salary Process</title>

            <div className="app-layout">
                <NavBar />
                <main>
                    <Header employeename="Priya" designation="HR Manager" profileImage={ProfilePhoto} />

                    {/* /* Payroll  code starts from here in sections */}


                    <section className="process-payroll">
                        <div className="payroll-process-group">
                            <div>
                                Year:
                                <select name="processyear" value={year} onChange={(e) => { setYear(e.target.value) }} id="processyear" className="drop-down-period-selection">
                                    <option value="2026">2026</option>
                                    <option value="2026">2027</option>
                                    <option value="2026">2028</option>
                                </select>
                                Month:
                                <select name="processmnth" value={month} onChange={(e) => { setMonth(e.target.value) }} id="processmnth" className="drop-down-period-selection">
                                    <option value="01">01</option>
                                    <option value="02">02</option>
                                    <option value="03">03</option>
                                    <option value="04">04</option>
                                    <option value="05">05</option>
                                    <option value="06">06</option>
                                    <option value="07">07</option>
                                    <option value="08">08</option>
                                    <option value="09">09</option>
                                    <option value="10">10</option>
                                    <option value="11">11</option>
                                    <option value="12">12</option>
                                </select>
                            </div>


                            <div>
                                <InputField label={"Total Days  "} type={"number"} name={totalDays} value={totalDays} setValue={setTotalDays} />
                            </div>
                            <div>
                                <InputField label={"Week Offs  "} type={"number"} name={weekOff} value={weekOff} setValue={setWeekOff} />
                            </div>

                            <div>
                                <button onClick={processPayroll}>Start Payroll Process</button>
                            </div>



                        </div>
                        {showEmpData && (<div className="employee-data">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Employee Code </th>
                                        <th>Employee Name </th>
                                        <th>Absent days </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {employeeData.map((emp) => {

                                        return (
                                            <tr key={emp.employee_id}>
                                                <td>{emp.employee_code}</td>
                                                <td>{emp.employee_name}</td>
                                                <td><input type="number" name="absentdays" value={absentDays[emp.employee_id

                                                ] || 0}
                                                    onChange={(e) => {
                                                        setAbsentDays((prev) => ({
                                                            ...prev,
                                                            [emp.employee_id]: Number(e.target.value)
                                                        }))
                                                    }} /></td>
                                            </tr>
                                        )
                                    })}
                                </tbody>

                            </table>
                            <button onClick={submitAbsentDays}>Submit</button>

                        </div>)}


                    </section>



                </main>

            </div>

        </>
    )
}