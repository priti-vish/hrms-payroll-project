import './IconButton.css'

export function IconButton({imageSrc, btnName, textPosition,handleFunction}){
    return(
        <>
        
        <button className="button-with-icon" onClick={handleFunction}>{textPosition === 'left' && btnName}
            <img src={imageSrc} alt=""/>{textPosition === 'right' && btnName}
        </button>
      
        
        </>
    )
}