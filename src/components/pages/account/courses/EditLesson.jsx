import React, { useEffect, useState, useRef, useMemo } from "react";
import Header from "../../../common/Header";
import Footer from "../../../common/Footer";
import UserSidebar from "../../../common/UserSidebar";
import { Link, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { apiUrl, token } from "../../../common/Config";
import JoditEditor from 'jodit-react';
import toast from "react-hot-toast";
import LessonVideo from "./LessonVideo";


const EditLesson = ({ placeholder }) => {
    const { register, handleSubmit, formState: { errors }, reset, setError } = useForm({});
    const [chapters, setChapters] = useState();
    const [loading, setLoading] = useState(false);
    const [lesson, setLesson] = useState([]);
    const [checked, setChecked] = useState(false);
    const params = useParams()

    const editor = useRef(null);
    const [content, setContent] = useState('');

    const config = useMemo(
        () => ({
            readonly: false, // all options from https://xdsoft.net/jodit/docs/,
            placeholder: placeholder || 'Start typings...'
        }),
        [placeholder]
    )

    const onSubmit = (data) => {
        data.description = content;
        setLoading(true)
         fetch(`${apiUrl}/lessons/${params.lessonId}`, {
            method: 'PUT',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        })
            .then(res => res.json())
            .then(result => {
                setLoading(false)
                if (result.status == 200) {
                    toast.success(result.message)
                } else {
                    console.log('Something went wrong.');
                }
            });
        
    }

    useEffect(() => {
        fetch(`${apiUrl}/chapters?course_id=${params.courseId}`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        })
            .then(res => res.json())
            .then(result => {
                if (result.status == 200) {
                    setChapters(result.data)
                } else {
                    console.log('Something went wrong.');
                }
            });

            // fetch lesson data 
            fetch(`${apiUrl}/lessons/${params.lessonId}`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        })
            .then(res => res.json())
            .then(result => {
                if (result.status == 200) {                    
                    setLesson(result.data)
                    reset({
                        lesson: result.data.title,
                        chapter_id: result.data.chapter_id,
                        status: result.data.status,
                        duration: result.data.duration
                    })
                    setContent(result.data.description)
                    setChecked(result.data.is_free_preview == 'yes'? true: false)
                } else {
                    console.log('Something went wrong.');
                }
            });

    }, [])
    return (
        <>
            <Header />
            <section className="section-4">
                <div className="container pb-5 pt-3">
                    <div className="row">
                        <div className="col-md-12 mt-5 mb-3">
                            <div className="d-flex justify-content-between">
                                <h2 className="h4 mb-0 pb-0">Edit Lesson</h2>
                                <Link className="btn btn-primary" to={`/account/courses/edit/${params.courseId}`}>Back</Link>
                            </div>
                        </div>
                        <div className="col-lg-3 account-sidebar">
                            <UserSidebar />
                        </div>
                        <div className="col-lg-9">
                            <div className="row">
                                <div className="col-md-7">
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        <div className='card border-0 shadow-lg'>
                                            <div className='card-body p-4'>
                                                <h4 className="h5 border-bottom pb-3 mb-3">Basic Information</h4>
                                                <div className="mb-3">
                                                    <label htmlFor="" className="form-lable">Title</label>
                                                    <input 
                                                    {
                                                        ...register('lesson',{
                                                            required: "The title field is required."
                                                        })
                                                    }
                                                    type="text" 
                                                    className={`form-control ${errors.lesson && 'is-invalid'}`} 
                                                    placeholder="Title" />
                                                    {
                                                        errors.lesson && <p className='invalid-feedback'>{errors.lesson.message}</p>
                                                    }
                                                </div>
                                                <div className="mb-3">
                                                    <label htmlFor="" className="form-lable">Chapter</label>
                                                    <select 
                                                    {
                                                        ...register('chapter_id',{
                                                            required: "Please select a chapter."
                                                        })
                                                    }
                                                    className={`form-select ${errors.chapter_id && 'is-invalid'}`} >
                                                        <option value="">Select a Chapter</option>
                                                        {
                                                            chapters && chapters.map(chapter => {
                                                                return (
                                                                    <option key={chapter.id} value={chapter.id}>{chapter.title}</option>
                                                                )
                                                            })
                                                        }
                                                    </select>
                                                    {
                                                        errors.chapter_id && <p className='invalid-feedback'>{errors.chapter_id.message}</p>
                                                    }
                                                </div>
                                                <div className="mb-3">
                                                    <label htmlFor="" className="form-lable">Duration (Mins)</label>
                                                    <input 
                                                    {
                                                        ...register('duration',{
                                                            required: "The duration field is required."
                                                        })
                                                    }
                                                    type="number" 
                                                    className={`form-control ${errors.duration && 'is-invalid'}`} 
                                                    placeholder="Duration" />
                                                    {
                                                        errors.duration && <p className='invalid-feedback'>{errors.duration.message}</p>
                                                    }
                                                </div>
                                                <div className="mb-3">
                                                    <label htmlFor="" className="form-lable">Description</label>
                                                <JoditEditor
                                                    ref={editor}
                                                    value={content}
                                                    config={config}
                                                    tabIndex={1} // tabIndex of textarea
                                                    onBlur={newContent => setContent(newContent)} // preferred to use only this option to update the content for performance reasons
                                                    onChange={newContent => {}}
                                                />
                                                </div>
                                                <div className="mb-3">
                                                    <label htmlFor="" className="form-lable">Status</label>
                                                    <select 
                                                    {
                                                        ...register('status',{
                                                            required: "The status field is required."
                                                        })
                                                    }
                                                    className="form-select">
                                                        <option value="1">Active</option>
                                                        <option value="0">Block</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <div className="d-flex">
                                                        <input 
                                                       {
                                                        ...register('free_preview')
                                                    }
                                                    checked={checked}
                                                    onChange={(e)=> setChecked(e.target.checked)}
                                                        className="form-check-input" 
                                                        id="freeLesson" 
                                                        type="checkbox" 
                                                        />
                                                        <label className="form-check-label ms-2" htmlFor="freeLesson">Free Lesson</label></div>
                                                </div>
                                                <div>
                                                    <button
                                                    disabled={loading}
                                                    className='btn btn-primary mt-5'>
                                                    {loading == false ? 'Update' : 'please wait...'}
                                                </button>
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                                <div className="col-md-5">
                        <LessonVideo lesson={lesson}/>
                        </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
};

export default EditLesson;
