import { useAppContext } from "../context/appContext";

const Alert = () => {
  const { showAlert, alertType, alertText } = useAppContext();
  return (
    <div className="alert-region" role="status">
      {showAlert && <p className={`alert ${alertType}`}>{alertText}</p>}
    </div>
  );
};

export default Alert;
