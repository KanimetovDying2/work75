import { useState } from "react";
import { TextField, Button, Stack } from "@mui/material";
import { axiosApi } from "../api/axiosApi";

const CipherForm = () => {
  const [formState, setFormState] = useState({ password: "", message: "" });
  const [encoded, setEncoded] = useState("");
  const [decoded, setDecoded] = useState("");

  const submitHandler = async (mode: "encode" | "decode") => {
    if (!formState.password) return alert("Type password first before send!");

    try {
      const response = await axiosApi.post(`/${mode}`, {
        password: formState.password,
        message: formState.message,
      });

      if (mode === "encode") {
        setEncoded(response.data.encoded);
        setDecoded("");
      } else {
        setDecoded(response.data.decoded);
        setEncoded("");
      }
    } catch (e) {
      alert("Error send!");
    }
  };

  return (
    <Stack spacing={2} sx={{ p: 2, maxWidth: 500, margin: "0 auto" }}>
      <TextField
        label="Decoded message"
        value={decoded}
        onChange={(e) => {
          setDecoded(e.target.value);
          setFormState((prev) => ({ ...prev, message: e.target.value }));
        }}
      />

      <TextField
        label="Password"
        value={formState.password}
        onChange={(e) =>
          setFormState((prev) => ({ ...prev, password: e.target.value }))
        }
      />

      <TextField
        label="Encoded message"
        value={encoded}
        onChange={(e) => {
          setEncoded(e.target.value);
          setFormState((prev) => ({ ...prev, message: e.target.value }));
        }}
      />

      <Button variant="contained" onClick={() => submitHandler("encode")}>
        Encode ↓
      </Button>
      <Button variant="outlined" onClick={() => submitHandler("decode")}>
        Decode ↑
      </Button>
    </Stack>
  );
};

export default CipherForm;
