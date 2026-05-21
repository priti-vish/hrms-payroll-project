import { Header } from "../components/Header";
import { IconButton } from "../components/IconButton";
import { NavBar } from "../components/NavBar";
import { SearchBar } from "../components/SearchBar";
import ExportIcon from '../src/assets/icons/export.svg'
import ImportIcon from '../src/assets/icons/import.svg'
import FilterIcon from '../src/assets/icons/filter.svg'
import DownArrowIcon from '../src/assets/icons/down-arrow.svg'
import PlusIcon from '../src/assets/icons/plus.svg'
import ProfilePhoto from '../src/assets/images/profile-1.jpg'
import { ProfileImg } from "../components/ProfileImg";
import { TabularData } from "../components/TabularData";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import "./EmployeeMaster.css";

export function EmployeeMaster({ employeeData, setEmployeeData }) {

    const navigate = useNavigate()
    const [searchValue, setSearchValue] = useState('');
    const [showImportEmployee, setShowImportEmployee] = useState(false);
    const [importFile, setImportFile] = useState(null);

    function handleImportSubmit(){

        if(!importFile){
            alert("Please select a file.")
            return 
        }

        const formData = new FormData();
        formData.append("file",importFile)

        fetch('http://localhost:3000/importemployee', {
            method: 'POST',
            body: formData
        }).then(res => res.json())
        .then(data =>{
            console.log(data)

            //To refresh the employee data and after import it will auto refresh the employee data list and we dont need to rrefresh te oage
            fetch('http://localhost:3000/')
            .then(res => res.json())
            .then(updatedData => 
                setEmployeeData(updatedData)
            )

        })
        .catch((err) =>{
            console.error("Import Failed: ", err)
        })
    }


    const filterData = employeeData.filter((e) => {
        return (
            e.employee_name.toLowerCase().includes(searchValue.toLowerCase()) || e.employee_code.toLowerCase().includes(searchValue.toLowerCase())
        );
    });

    function filterDepartment() {
        return (
            <>

            </>
        )
    }


    
    return (
        <>
            <title>Employee Master</title>

            <div className="app-layout">
                <NavBar />
                <main>
                    <Header employeename="Priya" designation="HR Manager" profileImage={ProfilePhoto} />

                    {showImportEmployee && (
                        <div className="overlay" onClick={()=>{setShowImportEmployee(false)}}>
                        <div className="import-container" onClick={(e)=>{e.stopPropagation()}}>
                            <h2>Import Employee </h2>
                            <div className="choose-file">
                                <input type="file" id="myfile" name="myfile" onChange={(event)=>{setImportFile(event.target.files[0])}} />
                            </div>
                            <button onClick={handleImportSubmit}>Submit</button> <button onClick={()=>{setShowImportEmployee(false)}}>Cancel</button>
                        </div>
                        </div>
                    )}

                    {/* /* Main Employee Master code starts from here in sections */}

                    <section className="employee-master">
                        <div className="header">
                            <div className="title">
                                <h1>Employee Management</h1>
                                <h4>View and manage all employee records</h4>
                            </div>

                            <div className="buttons">
                                <IconButton imageSrc={ExportIcon} btnName={"Export"} textPosition='right' handleFunction={() => { }} />
                                <IconButton imageSrc={ImportIcon} btnName={"Import"} textPosition='right' handleFunction={() => { setShowImportEmployee(true) }} />


                                <button className="add-employee-btn" onClick={() => navigate(`/addemployee`)}>
                                    {/* <a href="/addemployee"> */}
                                    <img src={PlusIcon} alt="add employee button" />
                                    <span>Add Employee</span>
                                    {/* </a> */}

                                </button>




                            </div>

                        </div>



                        <div className="all-employees">

                            <div className="container-header">

                                <div className="heading">
                                    <div>
                                        <h3>All Employees</h3>
                                        <h5>Search and filter employee records</h5>
                                    </div>
                                    <div className="buttons">
                                        <IconButton imageSrc={FilterIcon} btnName={"Advance Filters"} textPosition='right' handleFunction={() => { }} />
                                    </div>
                                </div>

                                <div className="filters">
                                    <SearchBar placeholder={"Search employees by name or employee Id..."} searchValue={searchValue} setSearchValue={setSearchValue} />

                                    <IconButton imageSrc={DownArrowIcon} btnName={"All Departments"} textPosition='left' handleFunction={filterDepartment} />
                                    <IconButton imageSrc={DownArrowIcon} btnName={"All Status"} textPosition='left' handleFunction={() => { }} />
                                </div>
                                <div>

                                </div>
                            </div>

                            {/* <!-- Employee list  --> */}

                            <div className="employees-list-card">


                                <TabularData employeeData={filterData} setEmployeeData={setEmployeeData} />


                            </div>

                        </div>
                    </section>




                </main>

            </div>


        </>
    );
}