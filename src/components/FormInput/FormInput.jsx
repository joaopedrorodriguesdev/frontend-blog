import EyeFillSvg from "../../assets/EyeFillSvg";
export default function FormInput({type, label, name, placeholder, maxlength, minlength, required, className}) {
  const classes = className + " formInput";
  if(type === "password") {
    return <>
    <div className={classes}>
      <label htmlFor={name}>{label}</label>
      <div className="flex-row">
        <input style={{"width": "90%"}} autocomplete="off" type={type} name={name} placeholder={placeholder} required={required} minLength={minlength} maxLength={maxlength}/>
        <button className="btn-show-password"><EyeFillSvg width={"25"} color={"#274C77"}/></button>
      </div>
    </div>
  </>;
  }

  return <>
    <div className={classes}>
      <label htmlFor={name}>{label}</label>
      <input autocomplete="off" type={type} name={name} placeholder={placeholder} required={required} minLength={minlength} maxLength={maxlength}/>
    </div>
  </>;
}