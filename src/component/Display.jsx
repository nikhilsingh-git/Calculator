import { useState } from "react"
import Style from "./Display.module.css"

const Display = ({ calculator }) => {

    const [valueSet , setValueSet] = useState()

    return (
        <>
            <div className="mt-3">
                <input type="text"
                    readOnly
                    className={`${Style.Display}`}
                    value={calculator}
                />
            </div>
        </>
    )

}

export default Display 