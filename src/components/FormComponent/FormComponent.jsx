export default function FormComponent({children}) {
  function handleSubmit(event) {
    event.preventDefault();
  }
  return <>
    <form onSubmit={handleSubmit}>
      {children}
    </form>
  </>
}