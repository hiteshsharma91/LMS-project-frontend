import React, { useEffect, useReducer, useState } from 'react'
import { useForm } from 'react-hook-form'
import { apiUrl, token } from '../../../common/Config'
import toast from 'react-hot-toast'
import Accordion from 'react-bootstrap/Accordion';
import UpdateChapter from './UpdateChapter';
import CreateLesson from './CreateLesson';
import { Link } from 'react-router-dom';
import { FaPlus } from "react-icons/fa";
import { BsPencilSquare } from "react-icons/bs";
import { FaTrashAlt } from "react-icons/fa";
import LessonSort from './LessonSort';
import SortChapters from './SortChapters';
import { MdDragIndicator } from "react-icons/md";


const ManageChapter = ({ course, params }) => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm()
    const [loading, setLoading] = useState(false);
    const [chapterData, setChapterData] = useState()
    const [lessonsData, setLessonsData] = useState([])

    // Update Chapter model
    const [showChapter, setShowChapter] = useState(false);
    const handleClose = () => setShowChapter(false);
    const handleShow = (chapter) => {
        setShowChapter(true);
        setChapterData(chapter);
    }

    // create Lesson model
    const [showLessonModel, setshowLessonModel] = useState(false);
    const handleCloseLessonModel = () => setshowLessonModel(false);
    const handleShowLessonModel = () => {
        setshowLessonModel(true);
    }

    // sort Lesson model
    const [showLessonSortModal, setShowLessonSortModal] = useState(false);
    const handleCloseLessonSortModal = () => setShowLessonSortModal(false);
    const handleShowLessonSortModel = (lessons) => {
        setLessonsData(lessons)
        setShowLessonSortModal(true);
    }

    // sort Chapter model
    const [showChapterSortModal, setShowChapterSortModal] = useState(false);
    const handleCloseChapterSortModal = () => setShowChapterSortModal(false);
    const handleShowChapterSortModel = (lessons) => {
        setShowChapterSortModal(true);
    }

    const chapterReducer = (state, action) => {
        switch (action.type) {
            case "SET_CHAPTER":
                return action.payload;

            case "ADD_CHAPTER":
                return [...state, action.payload];

            case "UPDATE_CHAPTER":
                return state.map(chapter => {
                    if (chapter.id === action.payload.id) {
                        return action.payload;
                    }
                    return chapter;
                });

            case "DELETE_CHAPTER":
                return state.filter(chapter => chapter.id != action.payload);

            default:
                return state;
        }
    }
    const [chapters, setChapters] = useReducer(chapterReducer, []);

    const onSubmit = async (data) => {
        setLoading(true)

        const formData = { ...data, course_id: params.id }

        const res = await fetch(`${apiUrl}/chapters`, {
            method: 'POST',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(formData)
        });

        const result = await res.json();
        setLoading(false)

        if (res.ok) {
            toast.success(result.message)
            reset()
            setChapters({ type: "ADD_CHAPTER", payload: result.data })
        } else {
            console.log('Something went wrong');
        }
    }

    const deleteChapter = async (id) => {

        if (confirm("Are you sure you want to delete")) {
            const res = await fetch(`${apiUrl}/chapters/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });

            const result = await res.json();
            setLoading(false)

            if (res.ok) {
                setChapters({ type: "DELETE_CHAPTER", payload: id })
                toast.success(result.message)
            } else {
                console.log('Something went wrong');
            }
        }

    }

    const deleteLession = async (id) => {
        if (confirm("Are you sure you want to delete")) {
            const res = await fetch(`${apiUrl}/lessons/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });

            const result = await res.json();
            setLoading(false)

            if (res.ok) {
                setChapters({ type: "UPDATE_CHAPTER", payload: result.chapter })
                toast.success(result.message)
            } else {
                console.log('Something went wrong');
            }
        }
    }

    useEffect(() => {
        if (course.chapters) {
            setChapters({ type: "SET_CHAPTER", payload: course.chapters })
        }
    }, [course])
    return (
        <>
            <div className='card shadow-lg border-0 mt-4 '>
                <div className='card-body p-4'>
                    <div className="d-flex ">
                        <div className='d-flex justify-content-between w-100'>
                            <h4 className="h5 mb-3">Chapters</h4>
                            <div>
                                <Link onClick={() => handleShowLessonModel()}><FaPlus size={12} /><strong> Add Lesson</strong></Link>
                                <Link className='ms-3' onClick={() => handleShowChapterSortModel()}><MdDragIndicator />
                                    <strong> Reorder Chapters</strong></Link>
                            </div>
                        </div>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)} className='mb-4'>
                        <div className='mb-3'>
                            <input
                                {
                                ...register("chapter", {
                                    required: "the chapter field is required."
                                })
                                }
                                type="text"
                                className={`form-control ${errors.chapter && 'is-invalid'}`}
                                placeholder='chapter..'
                            />
                            {
                                errors.chapter && <p className='invalid-feedback'>{errors.chapter.message}</p>
                            }
                        </div>
                        <button
                            disabled={loading}
                            className='btn btn-primary'>
                            {loading == false ? 'Save' : 'please wait...'}
                        </button>
                    </form>
                    <Accordion >
                        {
                            chapters.map((chapter, index) => {
                                return (
                                    <Accordion.Item key={chapter.id} eventKey={index}>
                                        <Accordion.Header>{chapter.title}</Accordion.Header>
                                        <Accordion.Body>
                                            <div className='row'>
                                                <div className='col-md-12'>
                                                    <div
                                                        className="d-flex justify-content-between mb-2 mt-4">
                                                        <h4 className="h5">Lessons</h4>
                                                        <Link className="h6" onClick={() => handleShowLessonSortModel(chapter.lessons)} data-discover="true">
                                                            <strong>Reorder Lessons</strong>
                                                        </Link>
                                                    </div>
                                                </div>
                                                <div className='col-md-12'>
                                                    {chapter.lessons && chapter.lessons.map(lesson => {
                                                        return (
                                                            <div className='card shadow px-3 py-2 mb-2' key={lesson.id}>
                                                                <div className='d-flex justify-content-between align-items-center'>
                                                                    <div>
                                                                        {lesson.title}
                                                                    </div>
                                                                    <div className='d-flex align-items-center gap-2'>
                                                                        {
                                                                            lesson.duration > 0 && <small className='fw-bold text-muted mb-0'>20 mins</small>
                                                                        }
                                                                        {
                                                                            lesson.is_free_preview == "yes" && <span className='badge bg-success'>Preview</span>
                                                                        }
                                                                        <Link
                                                                            to={`/account/courses/edit-lesson/${lesson.id}/${course.id}`}
                                                                        >
                                                                            <BsPencilSquare
                                                                                size={14}
                                                                                style={{ cursor: 'pointer' }}
                                                                            />
                                                                        </Link>
                                                                        <Link to={'#'}>
                                                                            <FaTrashAlt

                                                                                className='text-danger'
                                                                                onClick={() => deleteLession(lesson.id)}
                                                                                size={14}
                                                                                style={{ cursor: 'pointer' }}
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )
                                                    })}
                                                </div>
                                                <div className='col-md-12 mt-4'>
                                                    <div className='d-flex'>
                                                        <button
                                                            onClick={() => deleteChapter(chapter.id)}
                                                            className='btn btn-danger btn-sm'>Delete chapter</button>
                                                        <button
                                                            onClick={() => handleShow(chapter)}
                                                            className='btn btn-primary btn-sm ms-2'>Update chapter</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </Accordion.Body>
                                    </Accordion.Item>
                                )
                            })
                        }
                    </Accordion>
                </div>
            </div>
            <UpdateChapter
                chapterData={chapterData}
                showChapter={showChapter}
                handleClose={handleClose}
                setChapters={setChapters}
            />
            <CreateLesson
                showLessonModel={showLessonModel}
                handleCloseLessonModel={handleCloseLessonModel}
                course={course}
            />
            <LessonSort
                showLessonSortModal={showLessonSortModal}
                handleCloseLessonSortModal={handleCloseLessonSortModal}
                lessonsData={lessonsData}
                setChapters={setChapters}
            />
            <SortChapters
                showChapterSortModal={showChapterSortModal}
                handleCloseChapterSortModal={handleCloseChapterSortModal}
                course={course}
                setChapters={setChapters}
            />
        </>
    )
}

export default ManageChapter