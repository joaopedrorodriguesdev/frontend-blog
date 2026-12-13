import Button from "../components/Button/Button";
import CenterPage from "../components/Center/CenterPage";
import WhiteBox from "../components/WhiteBox/WhiteBox";
import FormInput from '../components/FormInput/FormInput';
import constants from "../config/constants.js";
import { useRef, useState } from "react";
import CoolAlert from "../components/CoolAlert/CoolAlert.jsx";

export default function RegisterPage() {

  //Fazer essas mesmas lógicas na página de login

  function handleRegister() {

    //Aqui tenho que fazer com que uma mensagem apareça no fundo explicando o erro
    if(password_1Ref.current.value !== password_2Ref.current.value) {
      alert("Passwords must be equal");
      return;
    }

    //Fazer lógica do 400 / 500, ou usuário já existe, ou email já cadastrado ou erro interno
    fetch(constants.apiURL + "/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "username": usernameRef.current.value,
        "email": emailRef.current.value,
        "password": password_1Ref.current.value
      })
    }).then((response) => {
      if(!response.ok) {
        if(response.status == 400) {
          setMessage("Email or username already registered");
        }
        if(response.status == 500) {
          setMessage("Internal server error, try later");
        }
      }
      if(response.ok) {
        setMessage("");
        setAlertVisible(true);
      }
    });
  }

  function handleClose() {
    setAlertVisible(false);
  }
  
  const [alertVisible, setAlertVisible] = useState(false);

  const emailRef = useRef();
  const password_1Ref = useRef();
  const password_2Ref = useRef();
  const usernameRef = useRef();

  const [message, setMessage] = useState("");

  return <>
    <CenterPage>
      <WhiteBox className={"testing"}>
        <FormInput type="email" name="email" label="Email address" placeholder={"youremail@gmail.com"} maxlength={255} minlength={5} required={true} className={"mt"} ref={emailRef}/>
        <FormInput type="password" name="password_1" label="Password" placeholder={""} maxlength={120} minlength={1} required={true} className={"mt"} ref={password_1Ref}/>
        <FormInput type="password" name="password_2" label="Confirm password" placeholder={""} maxlength={120} minlength={1} required={true} className={"mt"} ref={password_2Ref}/>
        <FormInput type="text" name="username" label="Username" placeholder={"brazilian_guy_67"} maxlength={80} minlength={5} required={true} className={"mt"} ref={usernameRef}/>
        <p style={{color:"red",fontWeight:"bold"}} className="mt">{message}</p>
        <Button className={"mt"} onClick={handleRegister}>Register</Button>
      </WhiteBox>
    </CenterPage>
    <CoolAlert isVisible={alertVisible} message={"User registered successfully"} handleClose={handleClose}></CoolAlert>
  </>
}