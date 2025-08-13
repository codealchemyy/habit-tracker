//// WHY: shows title & today's summary  + overall progress (numbers come from App via props)



export const Header = ({completed = 0, total = 0}) => {
    const today = new Date().toISOString()

    return (
        <>
            <header className="header">
                <h1>Habit Tracker</h1>
                <p>
                    <h4>Done {completed} of {total} todo's</h4> Today: {today}
                </p>
            </header>
        </>
    )
}