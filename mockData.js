const fs = require('fs');
const path = require('path');

const MOCK_MEETINGS = [
  {
    id: 'mock-meeting-123',
    subject: 'Project Kickoff Meeting',
    startDateTime: '2023-10-27T10:00:00Z',
    endDateTime: '2023-10-27T11:00:00Z'
  },
  {
    id: 'mock-meeting-456',
    subject: 'Weekly Sync',
    startDateTime: '2023-10-28T09:00:00Z',
    endDateTime: '2023-10-28T09:30:00Z'
  }
];

const MOCK_TRANSCRIPTS = [
  {
    id: 'mock-transcript-789',
    createdDateTime: '2023-10-27T10:05:00Z'
  }
];

function getSampleVtt() {
  return fs.readFileSync(path.join(__dirname, 'sample.vtt'), 'utf8');
}

module.exports = {
  MOCK_MEETINGS,
  MOCK_TRANSCRIPTS,
  getSampleVtt
};
