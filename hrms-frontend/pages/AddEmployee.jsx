import ProfilePhoto from '../src/assets/images/profile-1.jpg'
import { Header } from "../components/Header";
import { IconButton } from "../components/IconButton";
import { InputField } from '../components/InputField';
import { NavBar } from "../components/NavBar";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastMessage } from '../components/ToastMessage';
import './AddEmployee.css'

export function AddEmployee({ employeeData, setEmployeeData, editEmpId }) {

    const navigate = useNavigate()

    const [toastMessage, setToastMessage] = useState('')

    const [employeeDetails, setEmployeeDetails] = useState({
        name: '',
        employeeId: '',
        designation: '',
        department: '',
    })

    const [salary, setSalary] = useState({
        basic: '',
        hra: '',
        specialAllowance: '',
        pfDeduction: '',
    });
    // const [name, setName] = useState('')
    // const [employeeId, setEmployeeId] = useState('')
    // const [designation, setDesignation] = useState('')
    // const [department, setDepartment] = useState('')
    // const [basic, setBasic] = useState('')
    // const [hra, setHra] = useState('')
    // const [specialAllowance, setSpecialAllowance] = useState('')
    // const [totalAllowance, setTotalAllowance] = useState('')
    // const [pfDeduction, setPfDeduction] = useState('')
    // const [netPay, setNetPay] = useState('')

    useEffect(() => {

        if (editEmpId) {
            const empData = employeeData.find(emp => emp.employee_id === Number(editEmpId))
            if (empData) {

                setEmployeeDetails({
                    name: empData.employee_name,
                    employeeId: empData.employee_code,
                    designation: empData.designation,
                    department: empData.department,
                });

                setSalary({
                    basic: empData.basic,
                    hra: empData.hra,
                    specialAllowance: empData.special_allowance,
                    pfDeduction: empData.pfDeduction,
                })
                // setName(empData.employee_name)
                // setEmployeeId(empData.employee_code)
                // setDepartment(empData.department)
                // setDesignation(empData.designation)
            }
        }
    }, [editEmpId, employeeData])



    function editEmployee(event) {
        event.preventDefault();
        fetch(`http://localhost:3000/editemployee/${editEmpId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                employee_code: employeeDetails.employeeId,
                employee_name: employeeDetails.name,
                designation: employeeDetails.designation,
                department: employeeDetails.department,
                basic: salary.basic,
                hra: salary.hra,
                specialAllowance: salary.specialAllowance,
                pfDeduction: salary.pfDeduction

            })
        }).then(res => res.json())
            .then(data => {
                console.log(data)
                if (data.message === "Employee modified successfully") {
                    setEmployeeData(
                        employeeData.map(emp => {
                            if (emp.employee_id === Number(editEmpId)) {
                                return {
                                    ...emp,
                                    employee_code: employeeDetails.employeeId,
                                    employee_name: employeeDetails.name,
                                    designation: employeeDetails.designation,
                                    department: employeeDetails.department,
                                    basic: salary.basic,
                                    hra: salary.hra,
                                    specialAllowance: salary.specialAllowance,
                                    pfDeduction: salary.pfDeduction

                                }
                            }
                            return emp
                        })
                    )

                    

                }
                setToastMessage('Employee modified successfully!!')
                    setTimeout(() => {
                        navigate('/')
                        window.location.reload(); //Just for the quick fix later need proper way for refreshing after edit (remove this line n chk if u have forgotten why used this line)
                    }, 1000)
            })
        // setEmployeeData(
        //     employeeData.map(emp => {
        //         if (emp.id === editEmpId) {
        //             return {
        //                 ...emp,
        //                 name,
        //                 employeeId,
        //                 designation,
        //                 department,
        //                 salary
        //             }
        //         }
        //         return emp
        //     })
        // )

        // navigate('/')


    }

    function addNewEmployee(event) {
        event.preventDefault();

        // if (name && employeeId && designation && department && salary ) {
        // const newEmployee = {
        //     employee_name: employeeDetails.name,
        //     employee_code: employeeDetails.employeeId,
        //     designation: employeeDetails.designation,
        //     department: employeeDetails.department,
        //     employee_status: 1,
        // }
        fetch('http://localhost:3000/addemployee', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }, body: JSON.stringify({
                employee_code: employeeDetails.employeeId,
                employee_name: employeeDetails.name,
                designation: employeeDetails.designation,
                department: employeeDetails.department
            })
        }).then(res => res.json())
            .then(data => {

                const employeeId = data.employeeId

                return fetch('http://localhost:3000/addsalarystructure', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        employeeId: employeeId,
                        basic: salary.basic,
                        hra: salary.hra,
                        specialAllowance: salary.specialAllowance,
                        pf_deduction: salary.pfDeduction,
                    })
                })
                    // if (data.message === "Employee added successfully") {
                    //     setEmployeeData([...employeeData, newEmployee])
                    //     setEmployeeDetails({
                    //         name: '',
                    //         employeeId: '',
                    //         designation: '',
                    //         department: '',
                    //     })
                    //     setSalary({
                    //         basic: '',
                    //         hra: '',
                    //         specialAllowance: '',
                    //         pfDeduction: '',
                    //     });

                    //     navigate('/')
                    // }

                    .then(response => response.json())
                    .then(() => employeeId)
            })
            .then((employeeId) => {
                const newEmployee = {
                    employee_id: employeeId,
                    employee_name: employeeDetails.name,
                    employee_code: employeeDetails.employeeId,
                    designation: employeeDetails.designation,
                    department: employeeDetails.department,
                    basic: salary.basic,
                    hra: salary.hra,
                    specialAllowance: salary.specialAllowance,
                    pf_deduction: salary.pfDeduction
                }

                setEmployeeData([...employeeData, newEmployee])

                setEmployeeDetails({
                    name: '',
                    employeeId: '',
                    designation: '',
                    department: '',
                })
                setSalary({
                    basic: '',
                    hra: '',
                    specialAllowance: '',
                    pfDeduction: '',
                });

                setToastMessage('Employee added successfully!!')
                setTimeout(() => {
                    navigate('/')
                }, 1000)

            })

        // const newEmployee = {
        //     employee_name: name,
        //     employee_code: employeeId,
        //     designation: designation,
        //     department: department,
        //     employee_status: 1,
        //     salary: salary
        // }

        // setEmployeeData([...employeeData, newEmployee])

        // setName('')
        // setEmployeeId('')
        // setDepartment('')
        // setDesignation('')
        // setSalary('')
        // }

    }

    const handleEmployeeChange = (field, value) => {
        setEmployeeDetails(prev => ({
            ...prev,
            [field]: value
        }));
    };


    // const InputField = ({ type = "text", label, value, name, setValue }) => (
    //     <label htmlFor={name}>{label}
    //         <input type={type} value={value} name={name} id={name} placeholder={`Enter ${label}`} onChange={(event) => {
    //             setValue(event.target.value);
    //         }} />
    //     </label>
    // )

    const totalAllowance = Number(salary.basic) + Number(salary.hra) + Number(salary.specialAllowance);

    const netPay = totalAllowance - Number(salary.pfDeduction);


    return (
        <>
            <title>Add Employee</title>

            <div className="app-layout">
                <NavBar />
                <main>
                    <Header employeename="Priya" designation="HR Manager" profileImage={ProfilePhoto} />

                    {/* /* Main Employee Master code starts from here in sections */}

                    <section className='add-employee-form'>
                        <form onSubmit={editEmpId ? editEmployee : addNewEmployee}>
                            {/* <label htmlFor="name">Full Name
                                <input type="text" value={employeeDetails.name} name='name' id='name' placeholder='Enter the Full Name' onChange={(event) => {
                                    setEmployeeDetails(event.target.value);
                                }} /></label> */}

                            <InputField
                                type="text"
                                name="name"
                                label="Full Name"
                                value={employeeDetails.name}
                                setValue={(val) => handleEmployeeChange("name", val)}
                            />

                            <InputField
                                type="text"
                                name="employeeId"
                                label="Employee Id"
                                value={employeeDetails.employeeId}
                                setValue={(val) => handleEmployeeChange("employeeId", val)}
                            />

                            <InputField
                                type="text"
                                name="designation"
                                label="Designation"
                                value={employeeDetails.designation}
                                setValue={(val) => handleEmployeeChange("designation", val)}
                            />

                            <InputField
                                type="text"
                                name="department"
                                label="Department"
                                value={employeeDetails.department}
                                setValue={(val) => handleEmployeeChange("department", val)}
                            />

                            <label htmlFor="annualSalary">
                                Annual Salary: {totalAllowance * 12 || 0}
                            </label>
                            <label> Salary Compensation </label>
                            <InputField type={"number"} label="Basic" value={salary.basic} setValue={(val) => setSalary({ ...salary, basic: val })} name="basic" />
                            <InputField type={"number"} label="HRA" value={salary.hra} setValue={(val) => setSalary({ ...salary, hra: val })} name="hra" />
                            <InputField type={"number"} label="Special Allowance" value={salary.specialAllowance} setValue={(val) => setSalary({ ...salary, specialAllowance: val })} name="special_allowance" />
                            <label htmlFor="totalAllowance">
                                Total Allowance: {totalAllowance || 0}
                            </label>
                            <InputField type={"number"} label="PF Deduction" value={salary.pfDeduction} setValue={(val) => setSalary({ ...salary, pfDeduction: val })} name="pf_deduction" />
                            <label htmlFor="netPay">
                                Net Pay: {netPay || 0}
                            </label>


                            <button type='submit'>SUBMIT</button>
                        </form>

                        {toastMessage && <ToastMessage toastMessage={toastMessage} />}


                    </section>




                </main>

            </div>
        </>
    );
}