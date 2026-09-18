import { useState } from "react"

export default function BaseUseState() {
    const [count, setCount] = useState(1);
    console.log("rendering...");
    return (
        <>
            <h1>Base useState</h1>
            Counting: {count}
            <button onClick={() => setCount(count + 1)}>increase</button>
            <button onClick={() => setCount(1)}>reset</button>
        </>
    )
}