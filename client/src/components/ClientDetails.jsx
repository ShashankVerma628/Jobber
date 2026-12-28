import { useAppContext } from "../context/appContext";

const ClientDetails = () => {
  const { clientDetails } = useAppContext();

  if (!clientDetails) return null;

  return (
    <section className="posted-by">
      <h2>Posted by</h2>
      <p>{clientDetails.name}</p>
      <p className="muted">{clientDetails.company}</p>
    </section>
  );
};

export default ClientDetails;
