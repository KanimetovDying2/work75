import express from "express";
import cors from "cors";
import { Vigenere } from "caesar-salad";

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

interface ReqBody {
  password: string;
  message: string;
}

app.post(`/encode`, (req: express.Request<{}, {}, ReqBody>, res) => {
  const { password, message } = req.body;
  if (!password || !message) {
    return res.status(400).json({
      error: "Password and message are required",
    });
  }
  try {
    const result = Vigenere.Cipher(password).crypt(message);
    return res.send({ encoded: result });
  } catch (error) {
    return res.status(500).send({ error: "server 500 error" });
  }
});

app.post(`/decode`, (req: express.Request<{}, {}, ReqBody>, res) => {
  const { password, message } = req.body;
  if (!password || !message) {
    return res.status(400).json({
      error: "Password and message are required",
    });
  }
  try {
    const result = Vigenere.Decipher(password).crypt(message);
    return res.send({ decoded: result });
  } catch (error) {
    return res.status(500).send({ error: "server 500 error" });
  }
});

app.listen(port, () => {
  console.log(`Server started at port${port}`);
});
