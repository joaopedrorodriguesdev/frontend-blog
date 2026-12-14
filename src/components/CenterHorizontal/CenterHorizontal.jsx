export default function CenterHorizontal({ children, className }) {
  return <>
    <div className={"center-horizontal " + className}>
      {children}
    </div>
  </>
}