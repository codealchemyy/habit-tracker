// WHY: controlled form to add a habit; App owns the state, form just collects input


import { useState } from "react"

export const HabitForm = ({onAddHabit}) => {
    const [name, setName] = useState('')
    const [goal, setGoal] = useState(1)
    const [errors, setErrors] = useState({})


    const handleSubmit = (e) => {
        e.preventDefault();
        
        const nextErrors = {};
        const newName = name.trim();
        const newGoal = Number(goal)

        if (!newName) nextErrors.name = 'Field cannot be empty';
        if (!Number.isFinite(newGoal) || newGoal < 1) nextErrors.goal = 'It must be a number';

        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;


        onAddHabit({name: newName, goal: newGoal});
        setName(''),
        setGoal(1);
    }
    

    return (
        <>
            <form onSubmit={handleSubmit} className="habit-form">
                <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Add To do"
                />
                {errors.name && <small className="error"> {errors.goal} </small> }

                <input
                type='number'
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="Daily Goal"
                />
                {errors.name && <small className="error" > {errors.goal} </small> }

                <button
                type="submit"
                >Add Habit</button>
            </form>
            
        </>
    )
}