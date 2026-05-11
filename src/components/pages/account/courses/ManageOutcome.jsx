import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { data, Link, useParams } from 'react-router-dom'
import { apiUrl, token } from '../../../common/Config'
import { MdDragIndicator } from "react-icons/md";
import { HiOutlinePencilAlt } from "react-icons/hi";
import { FaTrashAlt } from "react-icons/fa";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import UpdateOutcome from './UpdateOutcome'




const ManageOutcome = () => {
    const [loading, setLoading] = useState(false)
    const [outcomes, setOutcomes] = useState([])
    const [outcomeData, setOutcomeData] = useState()    
    const { register, handleSubmit, formState: { errors }, reset } = useForm()
    const params = useParams()

    const [showOutcome, setShowOutcome] = useState(false);
    const handleClose = () => setShowOutcome(false);
    const handleShow = (outcome) =>{
        setShowOutcome(true);
        setOutcomeData(outcome);
    }

    const handleDragEnd = (result) => {
    if (!result.destination) return;

    const reorderedItems = Array.from(outcomes);
    const [movedItem] = reorderedItems.splice(result.source.index, 1);
    reorderedItems.splice(result.destination.index, 0, movedItem);

    setOutcomes(reorderedItems);
    saveOrder(reorderedItems);
    };

    const saveOrder = async (UpdatedOutcomes)=>{
        const res = await fetch(`${apiUrl}/sort-outcomes`, {
            method: 'POST',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({outcomes: UpdatedOutcomes})
        });

        const result = await res.json();
        if (res.ok) {
            toast.success(result.message)
            
        } else {
            console.log('Something went wrong');
        }
    }

    const onSubmit = async (data) => {
        setLoading(true)

        const formData = { ...data, course_id: params.id }

        const res = await fetch(`${apiUrl}/outcomes`, {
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
            fetchOutcomes()
        } else {
            console.log('Something went wrong');
        }
    }

    const fetchOutcomes = async () => {
        const res = await fetch(`${apiUrl}/outcomes?course_id=${params.id}`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        });

        const result = await res.json();
        console.log(result)
        if (res.ok) {
            setOutcomes(result.data);
        } else {
            console.log('Something went wrong');
        }
    }

    const deleteOutcome = async (id) => {
        if(confirm("Are you sure you want to delete?")){
            const res = await fetch(`${apiUrl}/outcomes/${id}`, {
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
            const newOutcomes = outcomes.filter(outcome => outcome.id != id)
            setOutcomes(newOutcomes)
            toast.success(result.message)
            fetchOutcomes()
        } else {
            console.log('Something went wrong');
        }
        }
    }

    useEffect(()=>{
        fetchOutcomes()
    },[params.id]);
  return (
    <>
        <div className='card shadow-lg border-0'>
            <div className='card-body p-4'>
                <div className="d-flex ">
                    <h4 className="h5 mb-3">Outcome</h4>
                </div>
                <form onSubmit = {handleSubmit(onSubmit)} className='mb-4'>
                    <div className='mb-3'>
                        <input
                        {
                            ...register("outcome",{
                                required: "the outcome field is required."
                            })
                        }
                            type="text" 
                            className= {`form-control ${errors.outcome && 'is-invalid'}`}
                            placeholder='Outcome..' 
                        />
                        {
                            errors.outcome && <p className='invalid-feedback'>{errors.outcome.message}</p>
                        }
                    </div>
                    <button 
                        disabled={loading} 
                    className='btn btn-primary'>
                        {loading == false? 'Save': 'please wait...'}
                    </button>
                </form>
                <DragDropContext onDragEnd={handleDragEnd} >
                    <Droppable droppableId="list">
                        {(provided) => (
                            <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
                                {
                                outcomes.map((outcome, index) => (
                                        <Draggable key={outcome.id} draggableId={`${outcome.id}`} index={index}>

                                        {(provided) => (
                                            <div
                                                ref={provided.innerRef}
                                                {...provided.draggableProps}
                                                {...provided.dragHandleProps}
                                                className="mt-2 border  bg-white shadow-lg  rounded"
                                            >
                                                <div className='card-body p-2 d-flex'>
                                                    <div><MdDragIndicator /></div>
                                                    <div className='d-flex justify-content-between w-100'>
                                                        <div className='ps-2'>
                                                            {outcome.text}
                                                        </div>
                                                        <div className='d-flex '>
                                                            <Link onClick={()=> handleShow(outcome)} className='text-primary me-2'>
                                                            <HiOutlinePencilAlt />
                                                            </Link>
                                                            <Link onClick={()=> deleteOutcome(outcome.id)} className='text-danger'>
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
                
                {
                    outcomes && outcomes.map(outcome =>{
                        return(

                        <div key={`outcome-${outcome.id}`} className='card shadow mb-2'>
                            {/* <div className='card-body p-2 d-flex'>
                                <div><MdDragIndicator /></div>
                                <div className='d-flex justify-content-between w-100'>
                                    <div className='ps-2'>
                                        {outcome.text}
                                    </div>
                                    <div className='d-flex '>
                                        <Link onClick={()=> handleShow(outcome)} className='text-primary me-2'>
                                        <HiOutlinePencilAlt />
                                        </Link>
                                        <Link onClick={()=> deleteOutcome(outcome.id)} className='text-danger'>
                                        <FaTrashAlt/>
                                        </Link>
                                    </div>
                                </div>
                            </div> */}
                        </div>
                        )
                    })
                }
            </div>
        </div>
        <UpdateOutcome
        outcomeData={outcomeData}
        showOutcome={showOutcome}
        handleClose={handleClose}
        outcomes={outcomes}
        setOutcomes={setOutcomes}
        fetchOutcomes={fetchOutcomes}
        />
    </>
  ) 
}
export default ManageOutcome