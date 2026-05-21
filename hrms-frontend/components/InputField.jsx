export function InputField({ type = "text", label, value, name, setValue }){
    return (
         <label htmlFor={name}>{label}
            <input type={type} value={value || ''} name={name} id={name} placeholder={`Enter ${label}`} onChange={(e) => {
                setValue(type === "number" ? Number(e.target.value) : e.target.value);
            }} />
        </label>
    )
}