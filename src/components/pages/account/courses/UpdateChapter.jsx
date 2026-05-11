import React, { useEffect, useState } from 'react'
import Modal from 'react-bootstrap/Modal';
import { useForm } from 'react-hook-form';
import { apiUrl, token } from '../../../common/Config';
import toast from 'react-hot-toast';

const UpdateChapter = ({chapterData, setChapters, showChapter, handleClose}) => {
    const [loading, setLoading] = useState(false)
    const { register, handleSubmit, formState: { errors }, reset } = useForm()

    const onSubmit = async (data) => {
        setLoading(true)
        const res = await fetch(`${apiUrl}/chapters/${chapterData.id}`, {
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
            setChapters({type: "UPDATE_CHAPTER", payload: result.data})
            toast.success(result.message)
        } else {
            console.log('Something went wrong');
        }
    }

    useEffect(() => {
        if(chapterData){
            reset({
                chapter: chapterData.title
            })
        }
    }, [chapterData])


  return (
    <>
      <Modal size='lg' show={showChapter} onHide={handleClose}>
        <form onSubmit={handleSubmit(onSubmit)}>
                <Modal.Header closeButton>
                <Modal.Title>Update Chapter</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className='mb-3'>
                        <label htmlFor="" className='form-label'>
                            chapter..
                        </label>
                        <input 
                            {
                                ...register('chapter',{
                                    required: "The chapter field is required."
                                })
                            }
                            type="text" 
                            className= {`form-control ${errors.chapter && 'is-invalid'}`}
                            placeholder='Chapter'
                        />
                        {
                            errors.chapter && <p className='invalid-feedback'>{errors.chapter.message}</p>
                        }
                    </div>
                </Modal.Body>
                <Modal.Footer>
                   <button 
                        disabled={loading} 
                        className='btn btn-primary'>
                        {loading == false? 'Save': 'please wait...'}
                    </button>
                </Modal.Footer>
            </form>
        </Modal>
    </>
    )
}

export default UpdateChapter