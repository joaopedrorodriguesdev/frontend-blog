import Header from "../components/Header/Header"
import Button from "../components/Button/Button";
import CenterHorizontal from "../components/CenterHorizontal/CenterHorizontal";
import PostsContainer from "../components/PostsContainer/PostsContainer";
export default function Home() {
  return <>
    <Header>
      <Button>Create post</Button>
    </Header>
    <CenterHorizontal className={"mt"}>
      <h1>Latest posts</h1>
    </CenterHorizontal>
    <CenterHorizontal className={"mt"}>
      <PostsContainer className={"mt"}>

      </PostsContainer>
    </CenterHorizontal>
  </>
}