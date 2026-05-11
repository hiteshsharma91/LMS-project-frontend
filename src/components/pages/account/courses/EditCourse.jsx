import React, { useEffect, useState } from 'react'
import Header from '../../../common/Header'
import Footer from '../../../common/Footer'
import { Link, useNavigate, useParams } from 'react-router-dom'
import UserSidebar from '../../../common/UserSidebar'
import { useForm } from 'react-hook-form'
import { apiUrl, token } from '../../../common/Config'
import toast from 'react-hot-toast'
import ManageOutcome from './ManageOutcome'
import ManageRequirement from './ManageRequirement'
import EditCover from './EditCover'
import ManagChapter from './ManagChapter'

const EditCourse = () => {

    const params = useParams();
    const [loading, setLoading] = useState(false)
    const [course, setCourse] = useState([]);

    const { register, handleSubmit, formState: { errors }, reset, setError } = useForm({
        defaultValues: async () => {
            const res = await fetch(`${apiUrl}/courses/${params.id}`, {
                method: 'GET',
                headers: {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
            });

            const result = await res.json();

            if (res.ok) {
                // 
                reset({
                    title: result.data.title,
                    category: result.data.category_id,
                    level: result.data.level_id,
                    language: result.data.language_id,
                    description: result.data.description,
                    sell_price: result.data.price,
                    cross_price: result.data.cross_price,

                })
                setCourse(result.data);
            }
            else {
                // 
                console.log('Something went wrong');

            }
        }
    });
    const [categories, setCategories] = useState([]);
    const [levels, setLevels] = useState([]);
    const [languages, setLanguages] = useState([]);

    const onSubmit = async (data) => {
        setLoading(true)
        const res = await fetch(`${apiUrl}/courses/${params.id}`, {
            method: 'PUT',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        const result = await res.json();
        setLoading(false)
        if (res.ok) {
            toast.success(result.message);
        }
        else {
            const errors = result.errors
            Object.keys(errors).forEach(field => {
                setError(field, { message: errors[field][0] })
            })
        }
    }

    const courseMetaData = async () => {
        const res = await fetch(`${apiUrl}/courses/meta-data`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        });

        const result = await res.json();

        if (res.ok) {
            setCategories(result.categories)
            setLevels(result.levels)
            setLanguages(result.languages)
        }
        else {
            // 
            console.log('Something went wrong');

        }
    }

    const changeStatus = async(course) => {
        const status = (course.status == 1)? 0 : 1;
        const res = await fetch(`${apiUrl}/change-course-status/${course.id}`, {
            method: 'POST',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({status: status})
        });

        const result = await res.json();

        if (res.ok) {
            toast.success(result.message)
            setCourse({...course, status: result.course.status})
        }
        else {
            // 
            console.log('Something went wrong');

        }
    

    }

    useEffect(() => {
        courseMetaData();
    }, [])

    return (
        <>
            <Header />
            <section className='section-4'>
                <div className='container pb-5 pt-3'>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item"><Link to="/account">Account</Link></li>
                            <li className="breadcrumb-item active" aria-current="page">Edit course</li>
                        </ol>
                    </nav>
                    <div className='row'>
                        <div className='col-md-12 mt-5 mb-3'>
                            <div className='d-flex justify-content-between'>
                                <h2 className='h4 mb-0 pb-0'>Edit course</h2>
                                <div>
                                    {
                                        course.status == 0 && 
                                        <Link onClick={()=> changeStatus(course)} className='btn btn-secondary'>Publish</Link>
                                    }
                                    {
                                        course.status == 1 && 
                                        <Link onClick={()=> changeStatus(course)} className='btn btn-primary'>Unpublish</Link>
                                    }
                                    <Link to={`/account/my-courses`} className='btn btn-light ms-2'>Back</Link>
                                    
                                </div>
                            </div>
                        </div>
                        <div className='col-lg-3 account-sidebar'>
                            <UserSidebar />
                        </div>
                        <div className='col-lg-9'>
                            <div className='row'>
                                <div className='col-md-7'>
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        <div className='card border-0 shadow-lg'>
                                            <div className='card-body p-4'>
                                                <h4 className="h5 border-bottom pb-3 mb-3">Course Details</h4>
                                                <div className='mb-3'>
                                                    <label className='form-label' htmlFor="title">Title</label>
                                                    <input type="text"
                                                        {
                                                        ...register('title', {
                                                            required: "the title field is required."
                                                        })
                                                        }
                                                        className={`form-control ${errors.title && "is-invalid"}`}
                                                        placeholder='title'
                                                    />
                                                    {
                                                        errors.title && <p className='invalid-feedback'>{errors.title?.message}</p>
                                                    }
                                                </div>
                                                <div className='mb-3'>
                                                    <label className='form-label' htmlFor="category">Category</label>
                                                    <select
                                                        className={`form-select ${errors.category && "is-invalid"}`}
                                                        id='category'
                                                        {
                                                        ...register('category', {
                                                            required: "the category field is required."
                                                        })
                                                        }
                                                    >
                                                        <option value="">Select a cetegory</option>
                                                        {
                                                            categories && categories.map(category => {
                                                                return (
                                                                    <option value={category.id} key={category.id}>{category.name}</option>
                                                                )
                                                            })
                                                        }
                                                    </select>
                                                    {
                                                        errors.category && <p className='invalid-feedback'>{errors.category.message}</p>
                                                    }
                                                </div>
                                                <div className='mb-3'>
                                                    <label className='form-label' htmlFor="level">Level</label>
                                                    <select
                                                        className={`form-select ${errors.level && "is-invalid"}`}
                                                        id='level'
                                                        {
                                                        ...register('level', {
                                                            required: "the level field is required."
                                                        })
                                                        }
                                                    >
                                                        <option value="">Select a level</option>
                                                        {
                                                            levels && levels.map(level => {
                                                                return (
                                                                    <option value={level.id} key={level.id} >{level.name}</option>
                                                                )
                                                            })
                                                        }
                                                    </select>
                                                    {
                                                        errors.level && <p className='invalid-feedback'>{errors.level.message}</p>
                                                    }
                                                </div>
                                                <div className='mb-3'>
                                                    <label className='form-label' htmlFor="language">Language</label>
                                                    <select
                                                        className={`form-select ${errors.language && "is-invalid"}`}
                                                        id='language'
                                                        {
                                                        ...register('language', {
                                                            required: "the language field is required."
                                                        })
                                                        }
                                                    >
                                                        <option value="">Select a Language</option>
                                                        {
                                                            languages && languages.map(language => {
                                                                return (
                                                                    <option value={language.id} key={language.id}>{language.name}</option>
                                                                )
                                                            })
                                                        }
                                                    </select>
                                                    {
                                                        errors.language && <p className='invalid-feedback'>{errors.language.message}</p>
                                                    }
                                                </div>
                                                <div className='mb-3'>
                                                    <label className='form-label' htmlFor="description">Description</label>
                                                    <textarea
                                                        {
                                                        ...register('description', {
                                                        })
                                                        }
                                                        id="discription"
                                                        rows={5} placeholder='Description...'
                                                        className='form-control'></textarea>
                                                </div>
                                                <h4 className="h5 border-bottom pb-3 mb-3">Pricing</h4>
                                                <div className='mb-3'>
                                                    <label className='form-label' htmlFor="sell-price">Sell price</label>
                                                    <input type="text"
                                                        {
                                                        ...register('sell_price', {
                                                            required: "the sell price field is required."
                                                        })
                                                        }
                                                        className={`form-control ${errors.sell_price && "is-invalid"}`}
                                                        placeholder='Sell price'
                                                        id='sell-price'
                                                    />
                                                    {
                                                        errors.sell_price && <p className='invalid-feedback'>{errors.sell_price.message}</p>
                                                    }
                                                </div>
                                                <div className='mb-3'>
                                                    <label className='form-label' htmlFor="cross-price">Cross price</label>
                                                    <input type="text"
                                                        {
                                                        ...register('cross_price', {
                                                        })
                                                        }
                                                        className={`form-control`}
                                                        placeholder='Cross price'
                                                        id='cross-price'
                                                    />
                                                </div>
                                                <button
                                                    disabled={loading}
                                                    className='btn btn-primary'>
                                                    {loading == false ? 'Update' : 'please wait...'}
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                    <ManagChapter
                                        course={course}
                                        params={params}
                                    />
                                </div>
                                <div className='col-md-5'>
                                    <ManageOutcome />
                                    <ManageRequirement />
                                    <EditCover
                                        course={course}
                                        setCourse={setCourse}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default EditCourse