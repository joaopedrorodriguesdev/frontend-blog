export default function FormInput({type, label, name, placeholder, maxlength, minlength, required, className}) {
  const classes = className + " formInput";
  return <>
    <div className={classes}>
      <label htmlFor={name}>{label}</label>
      <input autocomplete="off" type={type} name={name} placeholder={placeholder} required={required} minLength={minlength} maxLength={maxlength}/>  
    </div>
  </>;
}