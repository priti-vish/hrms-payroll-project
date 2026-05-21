
import { EmployeeMaster } from '../pages/EmployeeMaster'
import { AddEmployee } from '../pages/AddEmployee'
import { Routes, Route, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { ProcessPayroll } from '../pages/ProcessPayroll'
import { PayrollSummary } from '../pages/PayrollSummary'
import { HomeDashboard } from '../pages/HomeDashboard'
import './App.css'

function App() {


  const [employeeData, setEmployeeData] = useState([])

  useEffect(()=>{
    fetch('http://localhost:3000/')
    .then(response => response.json())
    .then(data =>{
      setEmployeeData(data)
    })
    .catch(err =>{
      console.log("Error: ", err)
    })
  },[])

  // const [employeeData, setEmployeeData] = useState([
  //   {
  //     id: crypto.randomUUID(),
  //     name: "Priya Sharma",
  //     employeeId: "Emp001",
  //     designation: "Senior Developer",
  //     department: "Tech",
  //     status: 0,
  //     salary: 1500000,
  //   },
  //   {
  //     id: crypto.randomUUID(),
  //     name: "Pooja Gogne",
  //     employeeId: "Emp002",
  //     designation: "Support Engineer",
  //     department: "Tech",
  //     status: 1,
  //     salary: 785000,
  //   },
  //   {
  //     id: crypto.randomUUID(),
  //     name: "Rahul Mehta",
  //     employeeId: "Emp003",
  //     designation: "UI/UX Designer",
  //     department: "Design",
  //     status: 1,
  //     salary: 950000,
  //   },
  //   {
  //     id: crypto.randomUUID(),
  //     name: "Anjali Verma",
  //     employeeId: "Emp004",
  //     designation: "Backend Developer",
  //     department: "Tech",
  //     status: 1,
  //     salary: 1200000,
  //   },
  //   {
  //     id: crypto.randomUUID(),
  //     name: "Siddharth Joshi",
  //     employeeId: "Emp005",
  //     designation: "DevOps Engineer",
  //     department: "Infrastructure",
  //     status: 0,
  //     salary: 1350000,
  //   },
  // ]);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const editEmpId = queryParams.get('id')

  return (
    <>
      <Routes>
        <Route path="/" element={<EmployeeMaster employeeData={employeeData} setEmployeeData={setEmployeeData} />} />
        <Route path="/homedashboard" element={<HomeDashboard />} />
        <Route path="/addemployee" element={<AddEmployee employeeData={employeeData} setEmployeeData={setEmployeeData} editEmpId={editEmpId} />} />
        <Route path="/processpayroll" element={<ProcessPayroll employeeData={employeeData} />} />
        <Route path="/payrollsummary" element={<PayrollSummary />} />
      </Routes>
    </>
  )
}

export default App
