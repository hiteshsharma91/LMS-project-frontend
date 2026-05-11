import React from 'react'
import { useEffect, useState } from 'react'
import Modal from 'react-bootstrap/Modal';
import { useForm } from 'react-hook-form';
import { apiUrl, token } from '../../../common/Config';
import toast from 'react-hot-toast';

const UpdateRequirement = ({handleClose, requirementData, setRequirements, requirements, showRequirement, fetchRequirements}) => {
    const [loading, setLoading] = useState(false)
    const { register, handleSubmit, formState: { errors }, reset } = useForm()

    useEffect(()=>{
        if(requirementData){
            reset({
                requirement: requirementData.text
            })
        }
    },[requirementData]);

    const onSubmit = async (data) => {
        setLoading(true)
        const res = await fetch(`${apiUrl}/requirements/${requirementData.id}`, {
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
            const updatedRequirements = requirements.map((item) => {
                if (item.id === requirementData.id) {
                    return {
                        ...item,
                        text: data.requirement
                    }
                }
                return item;
            })
            setRequirements(updatedRequirements)
            handleClose()
        } else {
                    console.log('Something went wrong');
                }
            }
  return (
    <>
        <Modal size='lg' show={showRequirement} onHide={handleClose}>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Modal.Header closeButton>
                <Modal.Title>Update Requirement</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className='mb-3'>
                        <label htmlFor="" className='form-label'>
                            Requirement
                        </label>
                        <input 
                            {
                                ...register('requirement',{
                                    required: "The requirement field is required."
                                })
                            }
                            type="text" 
                            className= {`form-control ${errors.requirement && 'is-invalid'}`}
                            placeholder='requirement'
                        />
                        {
                            errors.requirement && <p className='invalid-feedback'>{errors.requirement.message}</p>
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

export default UpdateRequirement