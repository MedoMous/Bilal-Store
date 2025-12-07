import styled from 'styled-components';

const PageContainer = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 3rem 1rem;
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  color: ${props => props.theme.colors.text};
  margin-bottom: 2rem;
  text-align: center;
`;

const Content = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);;
  padding: 2rem;
  border-radius: 0.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: white;  
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  margin-top: 2rem;
  color: white;
  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const ContactCard = styled.div`
  background: #f9fafb;
  color: #1f2937;   
  padding: 2rem;
  border-radius: 1rem;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);  
`;

const ContactIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const Contact = () => {
    return (
        <PageContainer>
            <PageTitle>Contact Us</PageTitle>
            <Content>
                <p style={{ textAlign: 'center', fontSize: '1.125rem', marginBottom: '2rem' }}>
                    We'd love to hear from you!
                </p>

                <ContactGrid>
                    <ContactCard>
                        <ContactIcon>📧</ContactIcon>
                        <h3>Email</h3>
                        <p>support@bilalstore.com</p>
                    </ContactCard>

                    <ContactCard>
                        <ContactIcon>📱</ContactIcon>
                        <h3>Phone</h3>
                        <p>+213 797 370 249</p>
                        <p>+213 799 218 724</p>
                    </ContactCard>

                    <ContactCard>
                        <ContactIcon>📍</ContactIcon>
                        <h3>Location</h3>
                        <p>Maghnia, Tlemcen</p>
                    </ContactCard>

                    <ContactCard>
                        <ContactIcon>💬</ContactIcon>
                        <h3>Social Media</h3>
                        <p>Follow us on Facebook & Instagram</p>
                    </ContactCard>
                </ContactGrid>
            </Content>
        </PageContainer>
    );
};

export default Contact;