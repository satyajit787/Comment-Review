import React, { useState, useEffect } from 'react'
import './TotoList.css'
import { useForm } from 'react-hook-form'

const TotoList = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const [tasks, setTasks] = useState([]) 
  const [editIndex, setEditIndex] = useState(null) 

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || []
    setTasks(storedTasks)
  }, [])

  const onSubmit = (data) => {
    let updatedTasks

    if (editIndex !== null) {
      updatedTasks = tasks.map((task, index) =>
        index === editIndex ? data : task
      )
      setEditIndex(null) 
    } else {
      updatedTasks = [...tasks, data]
    }

    setTasks(updatedTasks)
    localStorage.setItem("tasks", JSON.stringify(updatedTasks))
    reset()
  }

  const TackDelete = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index)
    setTasks(updatedTasks)
    localStorage.setItem("tasks", JSON.stringify(updatedTasks))

    if (editIndex === index) setEditIndex(null)
  }

  const TackEdit = (index) => {
    reset({ task: tasks[index].task }) 
    setEditIndex(index) 
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("task", { required: true })}
          type="text"
          placeholder="Enter Task..."
        />
        {errors.task && <span className="error">This field is required</span>}
        <button type="submit">
          {editIndex !== null ? "Update Task" : "Add Task"}
        </button>
      </form>

      <ul>
        {tasks.map((item, index) => (
          <li key={index}>
            {item.task}
            <button onClick={() => TackDelete(index)}>Delete</button>
            <button onClick={() => TackEdit(index)}>Edit</button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default TotoList