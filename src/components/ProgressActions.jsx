// WHY: holds global actions like "reset today"


export const ProgressActions = ({completed, total, onReset}) => {
    return (
       <>
        <p>Completed {completed} of {total} today</p>
        <button onClick={onReset} >Reset today's counts</button>
       </>
    )
}