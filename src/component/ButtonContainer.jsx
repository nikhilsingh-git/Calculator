import Style from "./ButtonContainer.module.css"

const ButtonContainer = ({ haldelOnClick }) => {

    const btn = ["C", "1", "2", "3", "+", "4", "5", "6", "-", "7", "8", "9", "*", ".", "0", "=", "/" ,"(" , ")" ,"DEL"]

    return (
        <>
            <div className={`${Style.ButtonContainer}`}>
                {btn.map((button) => <button
                    key={button}
                    className={`${Style.Button}`}
                    onClick={()=> haldelOnClick(button)}
                >{button}
                </button>)}
            </div>

        </>
    )


}

export default ButtonContainer 