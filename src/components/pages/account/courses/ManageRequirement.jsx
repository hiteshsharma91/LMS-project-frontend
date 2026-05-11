import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Link, useParams } from 'react-router-dom'
import { apiUrl, token } from '../../../common/Config'
import { MdDragIndicator } from 'react-icons/md'
import { HiOutlinePencilAlt } from 'react-icons/hi'
import { FaTrashAlt } from 'react-icons/fa'
import UpdateRequirement from './UpdateRequirement'
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";


const ManageRequirement = () => {
    const [loading, setLoading] = useState(false)
    const [requirements, setRequirements] = useState([])
    const [requirementData, setRequirementData] = useState()    
    const { register, handleSubmit, formState: { errors }, reset } = useForm()
    const params = useParams()

    const [showRequirement, setShowRequirement] = useState(false);
    const handleClose = () => setShowRequirement(false);
    const handleShow = (requirement) =>{
        setShowRequirement(true);
        setRequirementData(requirement);
    }
    const onSubmit = async (data) => {
        setLoading(true)

        const formData = { ...data, course_id: params.id }

        const res = await fetch(`${apiUrl}/requirements`, {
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
            fetchRequirements()
        } else {
            console.log('Something went wrong');
        }
    }

    const fetchRequirements = async () => {
        const res = await fetch(`${apiUrl}/requirements?course_id=${params.id}`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        });

        const result = await res.json();

        if (res.ok) {
            setRequirements(result.data);
        } else {
            console.log('Something went wrong');
        }
    }
        useEffect(() => {
        fetchRequirements()
    }, [params.id])

    const deleteRequirement = async (id) => {
        if(confirm("Are you sure you want to delete?")){
            const res = await fetch(`${apiUrl}/requirements/${id}`, {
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
            const newRequirements = requirements.filter(requirement => requirement.id != id)
            setRequirements(newRequirements)
            toast.success(result.message)
            fetchRequirements()
        } else {
            console.log('Something went wrong');
        }
        }
    }

    const handleDragEnd = (result) => {
    if (!result.destination) return;

    const reorderedItems = Array.from(requirements);
    const [movedItem] = reorderedItems.splice(result.source.index, 1);
    reorderedItems.splice(result.destination.index, 0, movedItem);

    setRequirements(reorderedItems);
    saveOrder(reorderedItems);
};
    const saveOrder = async (UpdatedRequirements)=>{
        const res = await fetch(`${apiUrl}/sort-requirements`, {
            method: 'POST',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({requirements : UpdatedRequirements})
        });

        const result = await res.json();
        if (res.ok) {
            toast.success(result.message)
            
        } else {
            console.log('Something went wrong');
        }
    }

  return (
    <>
        <div className='card shadow-lg border-0 mt-4'>
            <div className='card-body p-4'>
                <div className="d-flex ">
                    <h4 className="h5 mb-3">Requirement</h4>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className='mb-4'>
                    <div className='mb-3'>
                        <input
                            {...register("requirement", {
                                required: "the requirement field is required."
                            })}
                            type="text"
                            className={`form-control ${errors.requirement && 'is-invalid'}`}
                            placeholder='requirement..'
                        />
                        {
                            errors.requirement && (
                                <p className='invalid-feedback'>
                                    {errors.requirement.message}
                                </p>
                            )
                        }
                    </div>

                    <button disabled={loading} className='btn btn-primary'>
                        {loading === false ? 'Save' : 'please wait...'}
                    </button>
                </form>
                <DragDropContext onDragEnd={handleDragEnd} >
                    <Droppable droppableId="list">
                        {(provided) => (
                            <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
                                {
                                requirements.map((requirement, index) => (
                                        <Draggable key={requirement.id} draggableId={`${requirement.id}`} index={index}>

                                        {(provided) => (
                                            <div
                                                ref={provided.innerRef}
                                                {...provided.draggableProps}
                                                {...provided.dragHandleProps}
                                                className="mt-2 border bg-white shadow-lg  rounded"
                                            >
                                                <div className='card-body p-2 d-flex'>
                                                    <div><MdDragIndicator/></div>
                                                    <div className='d-flex justify-content-between w-100'>
                                                        <div className='ps-2'>
                                                            {requirement.text}
                                                        </div>
                                                        <div className='d-flex '>
                                                            <Link onClick={()=> handleShow(requirement)} className='text-primary me-2'>
                                                            <HiOutlinePencilAlt/>
                                                            </Link>
                                                            <Link onClick={()=> deleteRequirement(requirement.id)} className='text-danger'>
                                                            <FaTrashAlt/>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </Draggable>
                                ))}
                                {provided.placeholder}
                            </div>
                        )}
                    </Droppable>
                </DragDropContext>
            </div>
        </div>
        <UpdateRequirement
            requirements={requirements}
            showRequirement={showRequirement}
            setRequirements={setRequirements}
            requirementData={requirementData}
            handleClose={handleClose}
            fetchRequirements={fetchRequirements}

        />
    </>
  )
}

export default ManageRequirement