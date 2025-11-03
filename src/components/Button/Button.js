import { MdMessage } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import styles from './Button.module.css';
const Button=({isOutline,icon,text,...rest})=>{
  //const{isOutline,icon,text}=props;same as destructuring
  //console.log(props);/*instead of props.icon we can use icon directly in the return*/
  //since its a button component we can use rest operator to get all other props like onClick,onMouseEnter etc.
  return(
   <button {...rest} className={isOutline ? styles.outline_btn : styles.primary_btn}>
         {icon} 
         {text}
   </button>
  );
}

export default Button;