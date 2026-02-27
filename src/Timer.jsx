import { useRef, useState } from 'react';

export function Timer() {
    const intervalId = useRef();
    let currenttime = 0
    const [time, setTime] = useState(null);
    const focused = useRef()
    const [focusedFor, setFocusedFor] = useState(null)

    const startTimer = () => {
        intervalId.current = setInterval(() => {
            currenttime = currenttime + 1;
            setTime(() => currenttime)
        }, 1000)
    }

    const stopTimer = () => {
        focused.current = time;
        setFocusedFor(() => focused.current);
        clearInterval(intervalId.current)
        setTime(null)
    }

    const lastFocusedFor = <> Focused for {focusedFor} seconds </>

    if (time) {
        return (
            <>
                <div className='timer-wrapper'>
                    {time}
                    <button onClick={() => stopTimer()}>Stop</button>
                </div>
            </>
        )
    } else {
        return (
            <>
                {focusedFor && <h4> {lastFocusedFor} </h4> }
                <div className='timer-wrapper'>
                    <button onClick={() => startTimer()}>Start</button>
                </div>
            </>)
    }
}