import Seo from '../components/Seo.jsx';
import { Container, BtnLink } from '../components/Ui.jsx';

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found | Quantum AI Investing" />
      <section className="section">
        <Container>
          <div className="center" style={{ padding: '40px 0' }}>
            <h1>Page Not Found</h1>
            <p className="lead mt-10">Sorry, the page you are looking for does not exist.</p>
            <div className="mt-40">
              <BtnLink to="/" size="lg" icon>
                Back To Home
              </BtnLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
