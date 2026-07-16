import { Container, Typography } from "@mui/material";
import CipherForm from "./components/CipherForm";

const App = () => {
  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Vigenere Cipher
      </Typography>
      <CipherForm />
    </Container>
  );
};

export default App;
