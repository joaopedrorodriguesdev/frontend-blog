export default function Button({ children, className, onClick }) {
  const classes = className + " button";
  return <>
    <button className={classes} onClick={onClick}>{children}</button>
  </>
}