const express = require('express');
const { getAccessToken } = require('./auth');
const graph = require('./graph');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.static('public'));

// 1. Test endpoint to verify token acquisition
app.get('/api/auth-test', async (req, res) => {
  try {
    const token = await getAccessToken();
    res.json({ success: true, message: 'Token acquired successfully', token_preview: `${token.substring(0, 10)}...` });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 2. List meetings for a user
app.get('/api/meetings/:email', async (req, res) => {
  try {
    const userId = await graph.getUserId(req.params.email);
    const meetings = await graph.listMeetings(userId);
    res.json({ success: true, userId, meetings });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 3. List transcripts for a meeting
app.get('/api/transcripts/:email/:meetingId', async (req, res) => {
  try {
    const userId = await graph.getUserId(req.params.email);
    const transcripts = await graph.listTranscripts(userId, req.params.meetingId);
    res.json({ success: true, transcripts });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 4. Get transcript content
app.get('/api/transcript-content/:email/:meetingId/:transcriptId', async (req, res) => {
  try {
    const userId = await graph.getUserId(req.params.email);
    const content = await graph.getTranscriptContent(userId, req.params.meetingId, req.params.transcriptId);
    res.send(content); // Sends the VTT content as plain text
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Test your auth with: http://localhost:${PORT}/api/auth-test`);
});
