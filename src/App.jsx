import { useState } from 'react'
import './App.css';

import { Header } from './components/Header.jsx'
import { HabitForm } from './components/HabitForm.jsx'
import { HabitList } from './components/HabitList.jsx'



export const App = () => { 
  const [habits, setHabits] = useState([])

  //A state variable: habits starts as an empty array. You call setHabits(...) to replace it with a new array (immutably).

  const total = habits.length
  const completed = habits.filter(h => h.count >= h.goal).length


  const addHabit = ({name, goal}) => {
    const newName = String(name).trim();
    const newGoal = Number(goal);
    if (!newName || !Number.isFinite(newGoal) || newGoal < 1) return;

    const newHabit = {
      id: crypto.randomUUID(),
      name: newName,
      goal: newGoal,
      count: 0,
      date: new Date().toISOString().slice(0,10),
    }
    setHabits(prev => [...prev, newHabit])
    
  }

  const increment = (id) => {
    setHabits(prev => prev.map(h =>
      h.id === id ? {...h, count: Math.min(h.count +1, h.goal)}
      :h
    ))
  }

  const decrement = (id) => {
    setHabits(prev => prev.map(h =>
      h.id === id ? {...h, count: Math.max(h.count -1, 0)}
      :h
    ))
  }

  const deleteHabit = (id) => {
    setHabits(prev => prev.filter(h => h.id !== id))
  }

  

  
  return (
    <>
      <div className="app">
        <Header total={total} completed={completed} /> 
        <HabitList habits={habits} onIncrement={increment} onDecrement={decrement} onDelete={deleteHabit}/>
        <HabitForm onAddHabit={addHabit} /> 
      </div>

    </>
  )
}
