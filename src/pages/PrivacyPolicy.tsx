import { Link } from '../components/Links';
import { List, Address, Note } from '../components/Content';
import { LegalPage } from '../components/LegalPage';
import { locations } from '../data/site';

export function PrivacyPolicy() {
  return (
    <>
      <LegalPage
        title="Privacy Policy"
        lead="This page explains, in plain language, what information we collect and what we do with it."
        warn={
          <Note kind="legal">
            This whole page is a draft. It must be reviewed by a qualified adviser before the website is launched, and an effective date
            added.
          </Note>
        }
        sections={[
          [
            'collect',
            'Information we collect',
            <>
              <p>The information we collect depends on how you contact us. It may include:</p>
              <List
                items={[
                  'Your name, date of birth and contact details',
                  'Details about a patient you are contacting us for',
                  'The reason for an appointment, referral or eConsult',
                  'A GP’s name, practice and professional details',
                  'Any other information you choose to give us',
                ]}
              />
              <p>If you give us information about someone else, please make sure they know, unless you are legally able to act for them.</p>
              <Note kind="clinic">
                Whether the website uses cookies or analytics. This version uses neither, but it loads its font from Google Fonts, so Google
                receives each visitor’s IP address. Hosting the font on the website avoids this.
              </Note>
            </>,
          ],
          [
            'use',
            'How we use personal information',
            <>
              <p>We use personal information to:</p>
              <List
                items={[
                  'Reply to enquiries',
                  'Arrange and provide care',
                  'Process referrals and eConsult requests',
                  'Write to GPs and other health professionals involved in care',
                  'Manage the clinic',
                ]}
              />
              <Note kind="legal">
                The full list of uses, and whether any information is used for teaching, research or quality improvement.
              </Note>
            </>,
          ],
          [
            'health',
            'Health and sensitive information',
            <>
              <p>Health information is sensitive. This includes symptoms, diagnoses, medicines, test results and mental health history.</p>
              <p>Our forms ask only for what helps us respond. Please do not send Medicare, bank or card numbers through this website.</p>
              <Note kind="legal">
                How consent is collected and recorded, including where a person may not be able to consent for themselves.
              </Note>
            </>,
          ],
          [
            'share',
            'Sharing information',
            <>
              <p>
                We may need to share information with people involved in a patient’s care, such as their GP, another specialist or a testing
                service. We may also share information when the law requires it.
              </p>
              <Note kind="legal">
                Who information is shared with, the technology suppliers involved, and whether any information is sent or stored outside
                Australia.
              </Note>
            </>,
          ],
          [
            'security',
            'Storage and security',
            <>
              <p>
                Personal and health information needs to be protected from loss, misuse and access by people who should not see it. No
                method of sending information over the internet is completely secure.
              </p>
              <Note kind="legal">
                Where information is stored, the security measures in place, how long records are kept and what happens if there is a data
                breach.
              </Note>
            </>,
          ],
          [
            'rights',
            'Your privacy rights',
            <>
              <p>
                You can ask to see the personal information we hold about you, and ask us to correct it if it is wrong. You can also raise a
                concern about how your information has been handled.
              </p>
              <p>
                The <a href="https://www.oaic.gov.au/">Office of the Australian Information Commissioner</a> has general information about
                privacy and health records in Australia.
              </p>
              <Note kind="legal">How to make a request or complaint, how long a response takes, and any costs.</Note>
            </>,
          ],
          [
            'contact',
            'Privacy enquiries',
            <>
              <p>
                For questions about privacy, write to us or use the <Link to="contact-us">contact form</Link>.
              </p>
              <p>Dementia Diagnostics</p>
              <Address location={locations[0]} />
              <Note kind="clinic">Name or role of the privacy contact, with a direct phone number and email address.</Note>
            </>,
          ],
        ]}
      />
    </>
  );
}
