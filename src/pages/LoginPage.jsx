import { useRef } from "react";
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
      if(!response.ok) {
        alert("Failed to login");
      }
      if(response.ok) {
        alert("Success");
      }
    });
  }

  const emailRef = useRef();
  const passwordRef = useRef();

  return <>
    <CenterPage>
      <WhiteBox className={"testing"}>
        <FormInput type="email" name="email" label="Email address" placeholder={"youremail@gmail.com"} maxlength={255} minlength={5} required={true} className={"mt"} ref={emailRef}/>
        <FormInput type="password" name="password" label="Password" placeholder={""} maxlength={120} minlength={1} required={true} className={"mt"} ref={passwordRef}/>
        <Button className={"mt"} onClick={handleLogin}>Login</Button>
      </WhiteBox>
    </CenterPage>
  </>
}