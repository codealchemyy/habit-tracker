// WHY: single habit row; shows name, count/target, +/-; styling changes when done


export const HabitListItem = ({habit, onIncrement, onDecrement, onDelete}) => {
    const isComplete = habit.count >= habit.goal;

    return (
        <><li className= {`habit-item ${isComplete ? "complete": ""}`} >

            <h3>{habit.name}</h3>-<p>{habit.count} / {habit.goal}</p>
            
            <div className="habit-actions">
            <button onClick={() => onDecrement(habit.id)}>-</button>
            <button onClick={() => onIncrement(habit.id)}>+</button>
            <button onClick={() => onDelete(habit.id)}>Delete</button>
            </div> 
        </li>
      </>

    )
}