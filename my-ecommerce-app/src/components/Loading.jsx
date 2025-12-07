import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
`;

const SpinnerWrapper = styled.div`
  position: relative;
`;

const Spinner = styled.div`
  width: 4rem;
  height: 4rem;
  border: 4px solid #bfdbfe;
  border-top-color: #2563eb;
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`;

const LoadingText = styled.p`
  margin-top: 1rem;
  color: #6b7280;
  font-weight: 500;
`;

const Loading = ({ message = "Loading..." }) => {
    return (
        <LoadingContainer>
            <SpinnerWrapper>
                <Spinner />
            </SpinnerWrapper>
            <LoadingText>{message}</LoadingText>
        </LoadingContainer>
    );
};

export default Loading;