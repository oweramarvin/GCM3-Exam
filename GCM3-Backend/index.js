const express = require('express'); 
const cors = require('cors');
const { sql, config } = require('./db');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.post('/gcm3-backend/submit', async (req, res) => {
  try {
    const pool = await sql.connect(config);

    const answersJSON = JSON.stringify(req.body.answers);

    await pool.request()
      .input('Answers', sql.NVarChar(sql.MAX), answersJSON)
      .query('INSERT INTO SurveyResponses (Answers) VALUES (@Answers)');

    res.status(201).send('Survey submitted successfully');
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
