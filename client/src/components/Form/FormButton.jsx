import { useAppContext } from "../../context/appContext";

const FormButton = ({ type, text }) => {
  const { isLoading } = useAppContext();
  return (
    <button type={type} className="btn" disabled={isLoading}>
      {isLoading ? "Please wait…" : text}
    </button>
  );
};

export default FormButton;
