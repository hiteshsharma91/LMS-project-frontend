import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import UserSidebar from '../../common/UserSidebar'
import EditCourse from '../../common/EditCourse'
import Header from '../../common/Header'
import Footer from '../../common/Footer'
import { apiUrl, token } from '../../common/Config'


const MyCourses= ()=>{
    const [courses, setCourses] = useState([])

    const fetchCourses = async() => {
            const res = await fetch(`${apiUrl}/my-courses`, {
                method: 'GET',
                headers: {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
            });
    
            const result = await res.json();
    
            if (res.ok) {
                console.log(result);
                setCourses(result.courses)
            }
            else {
                console.log('Something went wrong');
    
            }
        }

        useEffect(()=>{
            fetchCourses()
        },[])

    return (
    <>
        <Header/>
            <section className='section-4'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-md-12 mt-5 mb-3'>
                            <div className='d-flex justify-content-between'>
                                <h2 className='h4 mb-0 pb-0'>My Courses</h2>
                                <Link to="/account/my-courses/create" className='btn btn-primary'>Create</Link>
                            </div>
                        </div>
                        <div className='col-lg-3 account-sidebar'>
                            <UserSidebar/>
                        </div>
                        <div className='col-lg-9'>
                            <div className='row gy-4'>
                                {
                                    courses && courses.map(course => {
                                        return(
                                            <EditCourse
                                            course={course}
                                            />  
                                        )
                                    })
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        <Footer/>
    </>
    )
}

export default MyCourses