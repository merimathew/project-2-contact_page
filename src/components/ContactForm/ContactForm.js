import styles from "./ContactForm.module.css";
import { MdMessage } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import Button from "../Button/Button";
import { useState }  from "react";

const ContactForm = () => {
  const[name,setName]=useState("");
  const[email,setEmail]=useState("");
  const[text,setText]=useState("");


  const onViaCall = () => {
    console.log("Via Call button clicked");
  };

  const onSubmit = (event) => {
    event.preventDefault();
    setName(event.target[0].value);
    setEmail(event.target[1].value);
    setText(event.target[2].value);
    }

  return (

    <section className={styles.container}>
      <div className={styles.contact_form}>
        <div className={styles.top_btn}>
          <Button
            text="Via Support Chat"
            icon={<MdMessage fontSize="24px" />}
          />
          <Button
            onClick={onViaCall}
            text="Via Call"
            icon={<FaPhoneAlt fontSize="24px" />}
          />
        </div>
        <Button
          isOutline={true}
          text="Via Email Form"
          icon={<HiMail fontSize="24px" />}
        />
        <form onSubmit={onSubmit}>
          <div className={styles.form_control}>
            <label htmlFor="name"> Name </label>
            <input type="text" id="name" />
          </div>

          <div className={styles.form_control}>
            <label htmlFor="email"> Email </label>
            <input type="email" id="email" />
          </div>

          <div className={styles.form_control}>
            <label htmlFor="text"> Text </label>
            <textarea name="text" rows="8"></textarea>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Button text="Submit" />
          </div>
         {/* <div> {name} {email} {text} </div> */}
        </form>
      </div>
      <div className={styles.contact_image}>
        <img src="./images/contact-img.svg" alt="contact-img" />
      </div>
    </section>
  );
};
export default ContactForm;
