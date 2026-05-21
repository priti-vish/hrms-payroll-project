import ProfilePhoto from '../src/assets/images/profile-1.jpg'
import Hihand from '../src/assets/icons/hi-hand.svg'
import { NavBar } from '../components/NavBar';
import { Header } from '../components/Header';
import { useEffect, useState } from 'react';
import './HomeDashboard.css';


export function HomeDashboard() {

    const [totalEmpCount, setTotalEmpCount] = useState(0);
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {



        const timer = setInterval(() => {
            setCurrentTime(new Date())
        }, 1000)


        fetch('http://localhost:3000/totalemployeescount')
            .then(response => response.json())
            .then(data => {
                setTotalEmpCount(data.total)
            })
            .catch(err => {
                console.log("Error: ", err);

            })

        return () => clearInterval(timer)
    }, [])

    return (
        <>

            <title>Dashboard</title>
            <div className="app-layout">
                <NavBar />
                <main>
                    <Header employeename="Priya" designation="HR Manager" profileImage={ProfilePhoto} />



                    {/* /* Main Dashboard code starts from here in sections */}

                    <div className='dashboard-page'>
                        <div className="greeting-text">

                            <h1>Good Evening HR Manager <img src={Hihand} alt="" height="35px" /></h1>
                            <h2>Here's what happening with your team today</h2>
                        </div>
                        <section>
                            <div className="current-time-card">
                                <div>
                                    <img src="clock.svg" alt="" /><span>Current Time</span>
                                </div>
                                <p>

                                    {currentTime.toLocaleTimeString('en-IN',
                                        {
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        }
                                    )}
                                </p>
                                <p>
                                    {/* Sunday, April 12, 2026 */}
                                    {currentTime.toLocaleDateString('en-IN',
                                        {
                                            weekday: 'long',
                                            month: 'long',
                                            day: 'numeric',
                                            year: 'numeric'
                                        }
                                    )}
                                </p>

                            </div>
                            <div className="leadership-card">
                                <img src="thoughts.svg" alt="" height="35px" width="35px" />
                                <div>
                                    <h3>Leadership Insight</h3>
                                    <h4>"People are the most important asset"</h4>
                                </div>
                            </div>
                        </section>

                        <section className="cards-summary-display">
                            <div className="card">
                                <div className="logo-increase-in-precent">
                                    <img src="employees.svg" alt="" height="40px" width="40px" />
                                    <span>+12%</span>
                                </div>
                                <div>
                                    <h1>{totalEmpCount}</h1>
                                    <p>Total Employees</p>
                                </div>

                            </div>
                            <div className="card">
                                <div className="logo-increase-in-precent">
                                    <img src="present.svg" alt="" height="40px" width="40px" />
                                    <span>+12</span>
                                </div>
                                <div>
                                    <h1>236</h1>
                                    <p>Present Today</p>
                                </div>
                            </div>
                            <div className="card">
                                <div className="logo-increase-in-precent">
                                    <img src="green-money.svg" alt="" height="40px" width="40px" /> {/*thisstyle="background-color: #ff00d4;"*/}
                                    <span>+8%</span> {/*thisstyle="background-color: rgba(86, 228, 68,0.3);"*/}
                                </div>
                                <div>
                                    <h1>$1.5M</h1>
                                    <p>Monthly Payroll</p>
                                </div>
                            </div>
                            <div className="card">
                                <div className="logo-increase-in-precent">
                                    <img src="notifications.svg" alt="" height="40px" width="40px" />{/* style="filter: invert();"*/}
                                    <span></span>
                                </div>
                                <div>
                                    <h1>14</h1>
                                    <p>Pending Approvals</p>
                                </div>
                            </div>
                        </section>

                        <section className="employees-upcoming-birthdays">
                            <div className="card-1 left-card-employees">
                                <div className="header-card">
                                    <div>
                                        <p>
                                            Recent Employees
                                        </p>
                                        <p>Latest team members who joined</p> {/*style="color: grey;"*/}
                                    </div>
                                    <div>
                                        <img src="arrow-trend-up.svg" alt="" height="25px" width="25px" />
                                    </div>
                                </div>
                                <div>
                                    {/* <!-- <div className="container-recent">
                                    <div className="profile">
                                        <div className="profile-img"><img src="arrow-trend-up.svg" alt=""></div>
                                        <div className="profile-role">
                                            <span><b>March month processed</b></span>
                                            <span style="color: grey;">Yesterday</span>
                                        </div>
                                    </div>

                                </div> --> */}

                                    <div className="container-recent">
                                        <div className="flex-space-between border-bottom">
                                            <div className="profile">
                                                <div className="profile-img"><img src="profile-1.jpg" alt="" /></div>
                                                <div className="profile-role">
                                                    <span><b>HR Manager</b></span>
                                                    <span>Admin</span>
                                                </div>
                                            </div>
                                            <p>Yesterday</p>
                                        </div>

                                        <div className="flex-space-between border-bottom">
                                            <div className="profile">
                                                <div className="profile-img"><img src="profile-1.jpg" alt="" /></div>
                                                <div className="profile-role">
                                                    <span><b>HR Manager</b></span>
                                                    <span>Admin</span>
                                                </div>
                                            </div>
                                            <p>Yesterday</p>
                                        </div>
                                        <div className="flex-space-between border-bottom">
                                            <div className="profile">
                                                <div className="profile-img"><img src="profile-1.jpg" alt="" /></div>
                                                <div className="profile-role">
                                                    <span><b>HR Manager</b></span>
                                                    <span>Admin</span>
                                                </div>
                                            </div>
                                            <p>Yesterday</p>
                                        </div>
                                    </div>


                                </div>




                            </div>


                            <div className="card-1 right-card">
                                <div>
                                    <div className="header-content bg-color-pinkshade">
                                        <img src="birthday.svg" alt="" height="30px" width="30px" />
                                        <span>Upcoming Birthdays</span>
                                    </div>
                                </div>

                                <div className="container">
                                    <div className="flex-space-between">
                                        <div className="profile">
                                            <div className="profile-img"><img src="profile-1.jpg" alt="" /></div>
                                            <div className="profile-role">
                                                <span><b>HR Manager</b></span>
                                                <span>Admin</span>
                                            </div>
                                        </div>
                                        <img src="cake.svg" alt="" height="30px" width="30px" />
                                    </div>
                                    <div className="flex-space-between">
                                        <div className="profile">
                                            <div className="profile-img"><img src="profile-1.jpg" alt="" /></div>
                                            <div className="profile-role">
                                                <span><b>HR Manager</b></span>
                                                <span>Admin</span>
                                            </div>
                                        </div>
                                        <img src="cake.svg" alt="" height="30px" width="30px" />
                                    </div>
                                </div>
                            </div>
                            <div className="card-1 right-card">
                                <div>
                                    <div className="header-content bg-color-orangeshade">
                                        <img src="pending-approvals.svg" alt="" height="30px" width="30px" />
                                        <span>Pending Approvals</span>
                                    </div>
                                </div>

                                <div className="container">
                                    <div className="flex-space-between">
                                        <div className="profile">
                                            <div className="profile-role">
                                                <span><b>HR Manager</b></span>
                                                <span>Admin</span>
                                            </div>
                                        </div>
                                        <p>Yesterday</p>
                                    </div>
                                    <div className="flex-space-between">
                                        <div className="profile">
                                            <div className="profile-role">
                                                <span><b>John Cena</b></span>
                                                <span>Worker</span>
                                            </div>
                                        </div>
                                        <p>Today</p>
                                    </div>
                                </div>
                            </div>

                        </section>
                    </div>






                </main>

            </div>
        </>
    )
}

