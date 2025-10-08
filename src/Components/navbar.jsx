import styles from "./nav.module.css";
import { FaSearch } from "react-icons/fa"
import logo from "../assets/weather.png"
import { useState } from "react";

const Navbar = ({onSearch}) => {

  const [input, setInput] = useState("")

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(input); // Send to App
  }

  return (
    <div className={styles.container}>
        <nav className={styles.navbar}>
            <img src={logo} alt="book" />
            <form action="" onSubmit={handleSubmit}>
              <input type="text" placeholder="City Name" onChange={(e) => setInput(e.target.value)}/>
              <button type="submit"><FaSearch /></button>
            </form>
        </nav>

    </div>
  )
}

export default Navbar