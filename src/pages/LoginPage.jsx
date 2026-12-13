import { useRef, useState } from "react";
import Button from "../components/Button/Button";
import CenterPage from "../components/Center/CenterPage";
import WhiteBox from "../components/WhiteBox/WhiteBox";
import FormInput from '../components/FormInput/FormInput';
import constants from "../config/constants.js";

export default function LoginPage() {

  function handleLogin() {
    fetch(constants.apiURL + "/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "email": emailRef.current.value,
        "password": passwordRef.current.value
      })
    }).then((response) => {
      console.log(response);
      if(!response.ok) {
        if(response.status == 500) {
          setMessage("Internal server error, try later");
        }
        if(response.status == 401) {
          setMessage("Incorect email or password");
        }
      }
      if(response.ok) {
        setMessage("");
      }
    });
  }

  function handleClose() {

  }

  const emailRef = useRef();
  const passwordRef = useRef();
  const [message, setMessage] = useState("");

  const [alertVisible, setAlertVisible] = useState(false);
  return <>
    <CenterPage>
      <WhiteBox className={"testing"}>
        <FormInput type="email" name="email" label="Email address" placeholder={"youremail@gmail.com"} maxlength={255} minlength={5} required={true} className={"mt"} ref={emailRef}/>
        <FormInput type="password" name="password" label="Password" placeholder={""} maxlength={120} minlength={1} required={true} className={"mt"} ref={passwordRef}/>
        <p style={{color:"red",fontWeight:"bold"}} className="mt">{message}</p>
        <Button className={"mt"} onClick={handleLogin}>Login</Button>
      </WhiteBox>
    </CenterPage>
  </>
}