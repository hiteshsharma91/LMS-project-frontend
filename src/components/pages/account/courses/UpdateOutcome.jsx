import React, { useEffect, useState } from 'react'
import Modal from 'react-bootstrap/Modal';
import { useForm } from 'react-hook-form';
import { apiUrl, token } from '../../../common/Config';
import toast from 'react-hot-toast';

const UpdateOutcome = ({showOutcome, handleClose, outcomes, setOutcomes, outcomeData, fetchOutcomes}) => {
    const [loading, setLoading] = useState(false)
    const { register, handleSubmit, formState: { errors }, reset } = useForm()

    useEffect(()=>{
        if(outcomeData){
            reset({
                outcome: outcomeData.text
            })
        }
    },[outcomeData]);

    const onSubmit = async (data) => {
        setLoading(true)
        const res = await fetch(`${apiUrl}/outcomes/${outcomeData.id}`, {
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
            toast.success(result.message)
            fetchOutcomes()
            handleClose()
        } else {
            console.log('Something went wrong');
        }
    }
  return (
    <>
    <Modal size='lg' show={showOutcome} onHide={handleClose}>
        <form onSubmit={handleSubmit(onSubmit)}>
                <Modal.Header closeButton>
                <Modal.Title>Update outcome</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className='mb-3'>
                        <label htmlFor="" className='form-label'>
                            outcome..
                        </label>
                        <input 
                            {
                                ...register('outcome',{
                                    required: "The outcome field is required."
                                })
                            }
                            type="text" 
                            className= {`form-control ${errors.outcome && 'is-invalid'}`}
                            placeholder='outcome'
                        />
                        {
                            errors.outcome && <p className='invalid-feedback'>{errors.outcome.message}</p>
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

export default UpdateOutcome