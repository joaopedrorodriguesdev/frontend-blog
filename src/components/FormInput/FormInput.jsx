import { useState } from "react";
import EyeFillSvg from "../../assets/EyeFillSvg";
export default function FormInput({type, label, name, placeholder, maxlength, minlength, required, className, ref}) {
  const classes = className + " formInput";
  const [realType, setRealType] = useState(type);
  if(type === "password") {
    return <>
    <div className={classes}>
      <label htmlFor={name}>{label}</label>
      <div className="flex-row">
        <input style={{"width": "90%"}} autoComplete="off" type={realType} name={name} placeholder={placeholder} required={required} minLength={minlength} maxLength={maxlength} ref={ref}/>
        <button className="btn-show-password" onClick={showPassword}><EyeFillSvg width={"25"} color={"#274C77"}/></button>
      </div>
    </div>
  </>;
  }

  return <>
    <div className={classes}>
      <label htmlFor={name}>{label}</label>
      <input autoComplete="off" type={type} name={name} placeholder={placeholder} required={required} minLength={minlength} maxLength={maxlength} ref={ref}/>
    </div>
  </>;

  function showPassword() {
    if(realType !== "password") {
      setRealType("password");
    } else {
      setRealType("text");
    }
  }
}