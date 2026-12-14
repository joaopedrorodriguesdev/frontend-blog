export default function PostsContainer({children, className}) {
  return <>
    <div className={"posts-container " + className}>
      {children}
    </div>
  </>
}