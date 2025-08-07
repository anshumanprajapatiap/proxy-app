const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/proxy', async (req, res) => {
  
  const { url, method, headers, body } = req.body;
  try {
    const response = await axios({
      url,
      method,
      headers,
      data: body,
      validateStatus: () => true,
    });

    res.status(response.status).json({
      status: response.status,
      headers: response.headers,
      body: response.data,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Proxy server running on http://localhost:${PORT}`));
