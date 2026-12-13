import Center from "../Center/CenterPage";
import Button from "../Button/Button";

export default function CoolAlert({message, isVisible, handleClose}) {
  return <>
    <div className="alertDiv" style={isVisible ? {"visibility":"visible"} : {"visibility":"hidden"}}>
      <Center>
        <div className="alertBox">
          <p style={{marginBottom:"7px"}}>{message}</p>
          <Button onClick={handleClose}>Close</Button>
        </div>
      </Center>
    </div>
  </>
}