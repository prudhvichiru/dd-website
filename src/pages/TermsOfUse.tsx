import { Link } from '../components/Links';
import { List, Note } from '../components/Content';
import { LegalPage } from '../components/LegalPage';

export function TermsOfUse() {
  return (
    <>
      <LegalPage
        title="Terms of Use"
        lead="Please read this page before relying on information from this website."
        warn={
          <Note kind="legal">
            This whole page is a draft. It must be reviewed by a qualified adviser before the website is launched, and an effective date
            added.
          </Note>
        }
        sections={[
          [
            'about',
            'About this website',
            <>
              <p>
                This website gives general information about Dementia Diagnostics and its services. It also lets patients, families and GPs
                send enquiries.
              </p>
              <p>Using this website, or sending a form, does not make you a patient of the clinic.</p>
              <Note kind="legal">The legal name and ABN of the business that operates this website.</Note>
            </>,
          ],
          [
            'medical',
            'Medical information',
            <>
              <p>
                The health information here is general. It has not been written for your personal situation. It may not cover every
                condition, treatment, risk or side effect.
              </p>
              <p>Mentioning a service or treatment does not mean it is suitable for you, or that you will be offered it.</p>
            </>,
          ],
          [
            'advice',
            'Not a substitute for medical advice',
            <>
              <p>
                Do not use this website to diagnose or treat a health problem. Do not delay seeing a doctor, or stop a medicine, because of
                something you have read here.
              </p>
              <p>Always speak with your GP or another qualified health professional about your own health.</p>
              <p className="callout">
                <strong>
                  In an emergency, call <a href="tel:000">000</a>.
                </strong>{' '}
                Do not use this website to ask for urgent help.
              </p>
            </>,
          ],
          [
            'using',
            'Using this website',
            <>
              <p>You may read, print and share pages for personal use, or to help a patient. Please do not:</p>
              <List
                items={[
                  'Give false information in a form, or pretend to be someone else',
                  'Send information about another person without a proper reason',
                  'Try to damage, copy or gain unauthorised access to the website',
                  'Reuse our name, logo or content for commercial purposes without permission',
                ]}
                cls="plain"
              />
              <Note kind="legal">Ownership of content and intellectual property.</Note>
            </>,
          ],
          [
            'links',
            'External links',
            <p>
              Some pages link to other websites, such as maps and government services. We do not control those websites. A link does not
              mean that we endorse everything on them.
            </p>,
          ],
          [
            'liability',
            'Limitation of liability',
            <>
              <p>We aim to keep this website accurate and available, but it may contain errors or be out of date at times.</p>
              <Note kind="legal">
                The full limitation of liability wording. It must take account of rights that cannot be excluded under Australian Consumer
                Law.
              </Note>
            </>,
          ],
          [
            'updates',
            'Updates to this website',
            <>
              <p>We may change this website and these terms. The version on this page is the current one.</p>
              <p>
                If you notice something that looks wrong, please <Link to="contact-us">let us know</Link>.
              </p>
              <Note kind="legal">Governing law, and how changes to these terms are communicated.</Note>
            </>,
          ],
        ]}
      />
    </>
  );
}
