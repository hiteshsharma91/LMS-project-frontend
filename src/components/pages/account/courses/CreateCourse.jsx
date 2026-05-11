import React from 'react'
import Header from "../../../common/Header";
import Footer from "../../../common/Footer";
import UserSidebar from "../../../common/UserSidebar";
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { apiUrl, token } from '../../../common/Config';
import toast from 'react-hot-toast';

const CreateCourse = () => {

    const navigate = useNavigate();   

    const { register, handleSubmit, formState: {errors}} = useForm();

    const onSubmit = async (data) =>{

        const res = await fetch(`${apiUrl}/courses`,{
            method: 'POST',
            headers:{
                'Content-type' : 'application/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });

        const result = await res.json();

        if(res.ok){
            toast.success(result.message);
            navigate('/account/courses/edit/'+result.data.id);
        }
        else{
            toast.error(result.message);
        }
    }
  return (
    <>
        <Header/>
            <section className='section-4'>
                <div className='container pb-5 pt-3'>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item"><Link to="/account">Account</Link></li>
                            <li className="breadcrumb-item active" aria-current="page">Create course</li>
                        </ol>
                    </nav>
                    <div className='row'>
                        <div className='col-md-12 mt-5 mb-3'>
                            <div className='d-flex justify-content-between'>
                                <h2 className='h4 mb-0 pb-0'>Create course</h2>
                            </div>
                        </div>
                        <div className='col-lg-3 account-sidebar'>
                            <UserSidebar/>
                        </div>
                        <div className='col-lg-9'>
                            <div className='row'>
                                <form onSubmit={handleSubmit(onSubmit)}>
                                    <div className='card border-0 shadow-lg'>
                                        <div className='card-body p-4'>
                                            <div className='mb-3'>
                                                <label htmlFor="title">Title</label>
                                                <input type="text" 
                                                    {
                                                        ...register('title', {
                                                            required: "the title field is required."
                                                        })
                                                    }
                                                    className= {`form-control ${errors.title && "is-invalid"}`}
                                                    placeholder='title'
                                                />
                                                {
                                                    errors.title && <p className='invalid-feedback'>{errors.title?.message}</p>
                                                }
                                            </div>
                                            <button className='btn btn-primary'>Continue</button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        <Footer/>
    </>
  )
}

export default CreateCourse