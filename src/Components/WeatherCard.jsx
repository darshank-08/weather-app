// src/components/WeatherCard.jsx
import styles from "./weatherCard.module.css";

const WeatherCard = ({ icon, label, value, unit }) => {
  return (
    <div className={styles.card}>
      <div className={styles.subcard}>
        <div className={styles.icon}>{icon}</div>
        <div className={styles.info}>
          <p className={styles.label}>{label}</p>
          <h3 className={styles.value}>
            {value} {unit}
          </h3>
        </div>
      </div>

    </div>
  );
};

export default WeatherCard;
