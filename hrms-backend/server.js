const express = require('express')
const mysql = require('mysql2')
const cors = require('cors')
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const csv = require('csv-parser')
const { error } = require('console')
const app = express()
const port = 3000

app.use(cors())
app.use(express.json())
const conn = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '#mysql@Root$0987',
    database: 'hrms'
})

//storage of file save

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/") //folder where file will be saved on backend
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname)
    }
})
//Need to create upload middleware

const upload = multer({ storage })

conn.connect((err) => {
    if (err) {
        console.log("DB not Connected!!", err)
    } else {
        console.log("DB connected!!")
        // test()  :: To check manually whether data was updating in the db or not
    }
})

//To get the data from backend for display
app.get('/', (req, res) => {
    conn.query('select e.employee_id as employee_id,e.employee_name as employee_name, e.employee_code as employee_code, e.designation as designation, e.department as department, e.employee_status as employee_status, ss.basic as basic, ss.hra as hra, ss.special_allowance as special_allowance, ss.pf_deduction as pfDeduction from employees e left join salary_structure ss on e.employee_id = ss.employee_id', (err, result) => {
        if (err) {
            console.log("Failed!", err)
        } else {
            res.send(result)
        }
    })
})

//To get the total employees
app.get('/totalemployeescount', (req, res) => {
    conn.query('select count(employee_id) as totalempcount from employees where employee_status = 1',
        (err, result) => {
            if (err) {
                res.send({
                    message: "Error fetching total employees count",
                    error: err
                })
            } else {
                res.send({
                    message: "Total employees count fetched",
                    total: result[0].totalempcount
                })
            }
        }
    )
})

//To delete the data
app.delete('/delete/:id', (req, res) => {
    const employeeId = req.params.id
    conn.query('delete from employees where employee_id = ?', [employeeId], (err, result) => {
        if (err) {
            res.send({
                message: "Error deleting employee",
                error: err
            })
        } else {
            result.affectedRows > 0 ? res.send({ message: "Employee deleted successfully" }) : res.send({ message: "Employee not found" })

        }
    })
})

//To add new data
app.post('/addemployee', (req, res) => {
    const { employee_code, employee_name, department, designation } = req.body

    conn.query('select * from employees where employee_code = ?', [employee_code],
        (err, result) => {
            if (err) {
                return res.send({
                    message: "Error connecting database.",
                    error: err
                })
            }
            //console.log(result)
            if (result.length > 0) {
                return res.send({
                    message: "Employee code already exists."
                })
            }

            if (result.employee_code === '') {
                return res.send({
                    message: "Employee code cannot be empty."
                })
            }
            if (employee_code) {
                //If emp code not exists then new entry will be inserted
                conn.query('insert into employees (employee_code, employee_name, department, designation) values (?,?,?,?)',
                    [employee_code, employee_name, department, designation],
                    (err, result) => {
                        if (err) {
                            res.send({
                                message: "Error adding employee",
                                error: err
                            })
                        } else {
                            res.send({
                                message: "Employee added successfully",
                                employeeId: result.insertId
                            })

                        }
                    }
                )
            }
        }
    )

})
app.post('/addsalarystructure', (req, res) => {
    const { employeeId, basic, hra, specialAllowance, pf_deduction } = req.body
    conn.query('insert into salary_structure (employee_id, basic, hra, special_allowance, pf_deduction) values (?,?,?,?,?)',
        [employeeId, basic, hra, specialAllowance, pf_deduction],
        (err, result) => {
            if (err) {
                res.send({
                    message: "Error adding salary structure",
                    error: err
                })
            } else {
                res.send({
                    message: "Employee salary structure added successfully",
                })

            }
        }
    )
})


//To edit or modify the existing data
app.put('/editemployee/:id', (req, res) => {
    const employeeId = req.params.id
    const { employee_code, employee_name, department, designation } = req.body
    conn.query('update employees set employee_code = ?,employee_name =?, department=?, designation=? where employee_id=? ',
        [employee_code, employee_name, department, designation, employeeId],
        (err1, result) => {
            if (err1) {
                res.send({
                    message: "Error modifying employee",
                    error: err1
                })
            } else {

                const { basic, hra, specialAllowance, pfDeduction } = req.body

                conn.query('select * from salary_structure where employee_id=?', [employeeId],
                    (err2, result) => {
                        if (err2) {
                            return res.send({
                                message: "Error connecting salary strcuture database.",
                                error: err2
                            })
                        }
                        if (result.length > 0) {
                            conn.query('update salary_structure set basic = ?,hra =?, special_allowance=?, pf_deduction=? where employee_id=? ', [basic, hra, specialAllowance, pfDeduction, employeeId],
                                (err3, result) => {
                                    if (err3) {
                                        res.send({
                                            message: "Error modifying salary structure",
                                            error: err3
                                        })
                                    }
                                })
                        }
                        if (result.length === 0) {
                            conn.query('insert into salary_structure (employee_id, basic, hra, special_allowance, pf_deduction) values (?,?,?,?,?) ', [employeeId, basic, hra, specialAllowance, pfDeduction],
                                (err3, result) => {
                                    if (err3) {
                                        res.send({
                                            message: "Error modifying salary structure",
                                            error: err3
                                        })
                                    }
                                })
                        }
                        res.send({ message: "Employee & Salary structure modified successfully" })
                    }
                )

            }
        }
    )
})
app.post('/processpayroll', (req, res) => {
    const { mnth, year, totalDays, weekOff, absentDays } = req.body

    //To check for duplicate payroll based on mnth n yr
    conn.query('select mnth, yr from payroll_run where mnth = ? and yr = ?', [mnth, year],
        (err, existing) => {
            if (err) {
                return res.send({
                    message: "Error connecting db!!",
                    error: err
                })
            }
            //if record exists then will give the message
            if (existing.length > 0) {
                return res.send({
                    message: `Payroll processed already processed for this ${mnth} month!!`
                })
            }

            //to start transaction incase if processing starts but due to some error hlf happen n other half is pending we use begin transation for commit n rollback all or none

            conn.beginTransaction((err) => {
                if (err) {
                    return res.send({
                        message: "Transaction error!!",
                        error: err
                    })
                }

                //Not error then will get emps n proceed further

                conn.query('select e.employee_id as employee_id,e.employee_name as employee_name, e.employee_code as employee_code, e.designation as designation, e.department as department, e.employee_status as employee_status, ss.basic as basic, ss.hra as hra, ss.special_allowance as special_allowance, ss.pf_deduction as pfDeduction from employees e left join salary_structure ss on e.employee_id = ss.employee_id',
                    (err1, employees) => {

                        //If i got any error while fetching the emps data so then will rollback the whole thing
                        if (err1) {
                            return conn.rollback(() => {
                                return res.send({
                                    message: "Error fetching employees data!!",
                                    err: err1
                                })
                            })

                        }

                        //If no employees then it will not go under loop and stops
                        if (employees.length === 0) {
                            return res.send({
                                message: "No employees found"
                            })
                        }


                        let completed = 0


                        employees.forEach(emp => {
                            //If we click on submit after entring absent then same entries are coming in db so that validation is being applied here

                            //Process code
                            const absent = absentDays?.[emp.employee_id] || 0
                            const presentdays = totalDays - weekOff - absent
                            const monthlyBasic = Number(emp.basic) / totalDays * presentdays
                            const monthlyHra = Number(emp.hra) / totalDays * presentdays
                            const monthlySpecialAllowance = Number(emp.special_allowance) / totalDays * presentdays
                            const monthlyPfDeduction = emp.pfDeduction / totalDays * presentdays
                            const totalAllowance = monthlyBasic + monthlyHra + monthlySpecialAllowance
                            const monthlyGross = Number(emp.basic) + Number(emp.hra) + Number(emp.special_allowance)
                            const totalDeduction = monthlyPfDeduction
                            const netPaid = totalAllowance - totalDeduction
                            conn.query('insert into payroll_run (employee_id, mnth, yr, monthly_basic, monthly_hra, monthly_special_allowance, monthly_pf_deduction, monthly_gross, total_allowance, total_deduction, net_paid, total_days, weekoff, absent_days) values (?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
                                [emp.employee_id, mnth, year, monthlyBasic, monthlyHra, monthlySpecialAllowance, monthlyPfDeduction, monthlyGross, totalAllowance, totalDeduction, netPaid, totalDays, weekOff, absent],
                                (err3, result) => {

                                    if (err3) {
                                        return conn.rollback(() => {
                                            return res.send({
                                                message: "Insert Failed, rolled backed",
                                                err: err3
                                            })
                                        })

                                    }

                                    completed++;

                                    if (completed === employees.length) {

                                        conn.commit((err) => {
                                            if (err) {
                                                return conn.rollback(() => {
                                                    return res.send({
                                                        message: "Insert Failed, rolled backed",
                                                        err: err
                                                    })
                                                })

                                            }

                                            return res.send({
                                                message: "Payroll Processed successfully",
                                                status: 200
                                            });
                                        })



                                    }
                                })

                            //end of payroll process

                        })
                    }
                )

            })
        })


})

app.get('/payrollsummary', (req, res) => {
    const { mnth, year } = req.body
    conn.query('select * from payroll_run pr left join employees e on e.employee_id = pr.employee_id where mnth = ? and yr = ?',[mnth, year], (err, result) => {
        if (err) {
            res.send({
                message: "Error fetching payroll summary",
                err: err
            })
        } else {
            //console.log(result);

            res.send(result)
        }
    })
})


//To import feature we will use formdata bcoz we willnt get data in json format thats why & multipart
app.post('/importemployee', upload.single("file"), (req, res) => {
    const fileData = []
    fs.createReadStream(req.file.path)
        .pipe(csv())
        .on("data", (data) => {
            fileData.push(data)
        })
        .on("end", () => {
            // console.log(fileData);
            let insertCount = 0;

            fileData.forEach(({ employee_code, employee_name, department, designation }) => {
                conn.query('insert into employees (employee_code, employee_name, department, designation) values (?,?,?,?)',
                    [employee_code, employee_name, department, designation],
                    (err, result) => {
                        insertCount++;
                        if (insertCount === fileData.length) {
                            res.send({
                                message: "File Imported Successfully",
                                data: fileData,
                                total: fileData.length
                            })
                        }
                    })

            })

        });



})






// function test(){
//     conn.query('insert into employees (employee_code, employee_name) values (?,?)',['EMP001','Priya Sharma'],
//         (err,result)=>{
//             if(err){
//                 console.log('Insert Failed');
//             }else{
//                 console.log('Insert Done.');

//             }
//         }
//     )
// }


app.listen(port, () => {
    console.log(`Listening on port: ${port}`)
})