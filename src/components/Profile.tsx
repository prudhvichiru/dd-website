import { plainText, services, type Specialist } from '../data/site';
import { List, Note } from './Content';
import { Link } from './Links';

export function Profile({ specialist: s }: { specialist: Specialist }) {
  return (
    <article className="profile" id={s.id}>
      <div className="portrait">
        {s.portrait ? (
          <img src={`assets/img/${s.portrait}`} alt={`Portrait of ${plainText(s.name)}`} />
        ) : (
          <div className="portrait-empty" role="img" aria-label={`Space for a portrait of ${plainText(s.name)}`}>
            <span>Portrait to be supplied</span>
          </div>
        )}
      </div>
      <div className="profile-text">
        <h3>{s.name}</h3>
        <p className="role">{s.role}</p>
        {s.profile.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <p>{s.roleExplained}</p>
        <h4>Areas of focus</h4>
        <List items={s.focus} />
        <h4>Related services</h4>
        <ul className="link-list">
          {s.services.map((slug) => (
            <li key={slug}>
              <Link to={slug}>{services.find((x) => x.slug === slug)?.name}</Link>
            </li>
          ))}
        </ul>
        {s.biography && (
          <>
            <h4>Biography</h4>
            <p>{s.biography}</p>
          </>
        )}
        {s.credentials.length > 0 && (
          <>
            <h4>Qualifications and memberships</h4>
            <List items={s.credentials} cls="plain" />
          </>
        )}
        {!(s.biography && s.credentials.length) && (
          <Note kind="clinic">{`Approved biography, qualifications, registration and portrait for ${s.name}`}</Note>
        )}
      </div>
    </article>
  );
}
