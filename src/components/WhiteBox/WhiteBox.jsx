export default function WhiteBox({children, className}) {
  const classes = className + " white-box";
  return <>
    <div className={classes}>
      {children}
    </div>
  </>
}