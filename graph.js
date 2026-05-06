const axios = require('axios');
const { getAccessToken } = require('./auth');
const mockData = require('./mockData');

const GRAPH_BASE_URL = 'https://graph.microsoft.com/v1.0';

/**
 * Gets the user ID for a given email address.
 * Required for many Graph API endpoints.
 */
async function getUserId(email) {
  const token = await getAccessToken();
  if (token === 'mock-access-token') return 'mock-user-id';

  const response = await axios.get(`${GRAPH_BASE_URL}/users/${email}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data.id;
}

/**
 * Lists online meetings for a specific user.
 */
async function listMeetings(userId) {
  const token = await getAccessToken();
  if (token === 'mock-access-token') return mockData.MOCK_MEETINGS;

  const response = await axios.get(`${GRAPH_BASE_URL}/users/${userId}/onlineMeetings`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data.value;
}

/**
 * Lists transcripts for a specific online meeting.
 */
async function listTranscripts(userId, meetingId) {
  const token = await getAccessToken();
  if (token === 'mock-access-token') return mockData.MOCK_TRANSCRIPTS;

  const response = await axios.get(
    `${GRAPH_BASE_URL}/users/${userId}/onlineMeetings/${meetingId}/transcripts`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data.value;
}

/**
 * Gets the content of a specific transcript.
 */
async function getTranscriptContent(userId, meetingId, transcriptId) {
  const token = await getAccessToken();
  if (token === 'mock-access-token') return mockData.getSampleVtt();

  const response = await axios.get(
    `${GRAPH_BASE_URL}/users/${userId}/onlineMeetings/${meetingId}/transcripts/${transcriptId}/content`,
    {
      headers: { Authorization: `Bearer ${token}` },
      params: { '$format': 'text/vtt' }
    }
  );
  return response.data;
}

module.exports = {
  getUserId,
  listMeetings,
  listTranscripts,
  getTranscriptContent
};
