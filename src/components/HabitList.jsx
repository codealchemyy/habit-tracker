// WHY: dumb list that renders the list; receives data + handlers via props

import { HabitListItem } from "./HabitListItem"


export const HabitList = ({habits, onIncrement, onDecrement, onDelete}) => {
    if (habits.length === 0) {
        return <p>No habits yet</p>
    }

    return (
        <>
            {habits.map((habit) => (
                <HabitListItem 
                    key={habit.id}
                    habit={habit}
                    onIncrement={onIncrement}
                    onDecrement={onDecrement}
                    onDelete={onDelete}
                />
            ))}
            
        </>
    )
}

