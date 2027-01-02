import { plainText, services, type Specialist } from '../data/site';

import { Link } from './Links';

export function Profile({ specialist: s }: { specialist: Specialist }) {
  return (
    <article className="profile-card" id={s.id}>
      <div className="pc-photo">
        {s.portrait ? (
          <div className="pc-img">
            <img src={`assets/img/${s.portrait}`} alt={`Portrait of ${plainText(s.name)}`} />
          </div>
        ) : (
          <div className="pc-img">
            <div className="portrait-empty" role="img" aria-label={`Space for a portrait of ${plainText(s.name)}`}>
              <span>Portrait to be supplied</span>
            </div>
          </div>
        )}
      </div>

      <div className="pc-body">
        <div className="pc-header">
          <h3>{s.name}</h3>
          <p className="pc-role">{s.role}</p>
          {s.credentials.length > 0 && (
            <ul className="pc-tags">
              {s.credentials.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          )}
        </div>

        {s.profile.length > 0 && (
          <div className="pc-section">
            {s.profile.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        )}

        {s.biography && (
          <div className="pc-section">
            <h4>Background</h4>
            <p>{s.biography}</p>
          </div>
        )}

        <div className="pc-section">
          <h4>Areas of focus</h4>
          <ul className="pc-focus">
            {s.focus.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>
        <div className="pc-section">
          <h4>Related services</h4>
          <ul className="link-list">
            {s.services.map((slug) => (
              <li key={slug}>
                <Link to={slug}>{services.find((x) => x.slug === slug)?.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
