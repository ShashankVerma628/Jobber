import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import moment from "moment";
import { Loader } from "../components";
import { useAppContext } from "../context/appContext";
import { cleanList, externalLink } from "../utils/format";

const years = ({ startDate, endDate }) =>
  `${moment(startDate).format("MMM YYYY")} to ${endDate ? moment(endDate).format("MMM YYYY") : "now"}`;

const History = ({ title, items, nameKey }) =>
  items?.length > 0 && (
    <section>
      <h2>{title}</h2>
      {items.map((item) => (
        <div className="history-item" key={item._id}>
          <h3>{item[nameKey]}</h3>
          <p className="muted">{years(item)}</p>
          <p>{item.description}</p>
        </div>
      ))}
    </section>
  );

const Tags = ({ title, items }) =>
  cleanList(items).length > 0 && (
    <section>
      <h2>{title}</h2>
      <ul className="skills">
        {cleanList(items).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );

const CandidateProfilePage = () => {
  const { isLoading, getCandidateProfileData, candidateData } = useAppContext();
  const { candidateId } = useParams();
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    getCandidateProfileData(candidateId);
    setRequested(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [candidateId]);

  const candidate = candidateData?._id === candidateId ? candidateData : null;

  if (!candidate) {
    return (
      <div className="page">
        {isLoading || !requested ? (
          <Loader text="Loading profile…" />
        ) : (
          <div className="empty">
            <h1>We couldn't open this profile</h1>
            <p>It may have been removed. Check the link and try again.</p>
          </div>
        )}
      </div>
    );
  }

  const links = [
    ["GitHub", candidate.githubLink],
    ["LinkedIn", candidate.linkedinLink],
    ["Twitter", candidate.twitterLink],
  ].filter(([, link]) => link);

  return (
    <div className="page candidate">
      <h1>{candidate.name}</h1>
      <p className="company">{candidate.title}</p>

      <dl className="contact">
        <div>
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${candidate.email}`}>{candidate.email}</a>
          </dd>
        </div>
        {candidate.contactNumber && (
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:${candidate.contactNumber}`}>{candidate.contactNumber}</a>
            </dd>
          </div>
        )}
        {candidate.address && (
          <div>
            <dt>Address</dt>
            <dd>{candidate.address}</dd>
          </div>
        )}
        {links.length > 0 && (
          <div>
            <dt>Links</dt>
            <dd className="contact-links">
              {links.map(([name, link]) => (
                <a key={name} href={externalLink(link)} target="_blank" rel="noreferrer">
                  {name}
                </a>
              ))}
            </dd>
          </div>
        )}
      </dl>

      <Tags title="Skills" items={candidate.skills} />
      <Tags title="Languages" items={candidate.languages} />
      <History title="Work experience" items={candidate.workExperience} nameKey="companyName" />
      <History title="Education" items={candidate.education} nameKey="collegeName" />
    </div>
  );
};

export default CandidateProfilePage;
