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
    line-height: 1.8;
    color: white;
`;

const Section = styled.div`
    margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
    font-size: 1.5rem;
    font-weight: bold;
    color: white;
    margin-bottom: 1rem;
`;

const About = () => {
    return (
        <PageContainer>
            <PageTitle>About Bilal Store</PageTitle>
            <Content>
                <Section>
                    <SectionTitle>Welcome to Our Store! 🛍️</SectionTitle>
                    <p>
                        Bilal Store is your trusted destination for quality products at competitive prices.
                    </p>
                </Section>

                <Section>
                    <SectionTitle>Our Mission</SectionTitle>
                    <p>
                        Our mission is to make online shopping easy, convenient, and enjoyable.
                    </p>
                </Section>

                <Section>
                    <SectionTitle>Why Choose Us?</SectionTitle>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        <li>✅ High-quality products</li>
                        <li>✅ Competitive prices</li>
                        <li>✅ Fast shipping</li>
                        <li>✅ Excellent support</li>
                    </ul>
                </Section>
            </Content>
        </PageContainer>
    );
};

export default About;