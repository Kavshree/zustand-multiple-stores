import { useState } from "react"

export function ThemeSwitcher() {
    const [dark, setDark] = useState(true);

    const toggle = () => {
        setDark(() => !dark)
    }
    return (
        <div>
            <label>Current Theme: {dark ? 'Dark' : 'Light'}</label>
            <div>
                <label htmlFor="themeSelect">Change Theme:</label>
                <input id="themeSelect" checked={dark} name="themeSelect" type="checkbox" onChange={(e) => toggle()} />
            </div>
        </div>
    )
}