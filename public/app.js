const fetchBtn = document.getElementById('fetchBtn');
const emailInput = document.getElementById('emailInput');
const meetingsList = document.getElementById('meetingsList');
const transcriptViewer = document.getElementById('transcriptViewer');
const currentMeetingTitle = document.getElementById('currentMeetingTitle');
const currentMeetingDate = document.getElementById('currentMeetingDate');
const loader = document.getElementById('loader');
const authStatus = document.getElementById('authStatus');

// 1. Check Auth Status on Load
async function checkAuth() {
    try {
        const response = await fetch('/api/auth-test');
        const data = await response.json();
        if (data.success) {
            authStatus.innerHTML = `<span style="color: #4ade80">●</span> Azure Connected ${data.token_preview.includes('mock') ? '(Mock Mode)' : ''}`;
        } else {
            authStatus.innerHTML = `<span style="color: #f87171">●</span> Azure Error: ${data.error}`;
        }
    } catch (err) {
        authStatus.innerHTML = `<span style="color: #f87171">●</span> Backend Offline`;
    }
}

// 2. Fetch Meetings
fetchBtn.addEventListener('click', async () => {
    const email = emailInput.value;
    if (!email) return alert('Please enter an email');

    loader.style.display = 'flex';
    try {
        const response = await fetch(`/api/meetings/${email}`);
        const data = await response.json();
        
        if (data.success) {
            renderMeetings(data.meetings, email);
        } else {
            alert('Error: ' + data.error);
        }
    } catch (err) {
        alert('Failed to fetch meetings');
    } finally {
        loader.style.display = 'none';
    }
});

function renderMeetings(meetings, email) {
    meetingsList.innerHTML = '';
    if (meetings.length === 0) {
        meetingsList.innerHTML = '<li class="empty-state">No meetings found.</li>';
        return;
    }

    meetings.forEach(meeting => {
        const li = document.createElement('li');
        li.className = 'meeting-item';
        const date = new Date(meeting.startDateTime).toLocaleString();
        li.innerHTML = `
            <div class="title">${meeting.subject}</div>
            <div class="date">${date}</div>
        `;
        li.addEventListener('click', () => {
            document.querySelectorAll('.meeting-item').forEach(el => el.classList.remove('active'));
            li.classList.add('active');
            loadTranscript(email, meeting.id, meeting.subject, date);
        });
        meetingsList.appendChild(li);
    });
}

// 3. Load and Parse Transcript
async function loadTranscript(email, meetingId, title, date) {
    loader.style.display = 'flex';
    transcriptViewer.innerHTML = '';
    currentMeetingTitle.innerText = title;
    currentMeetingDate.innerText = date;

    try {
        // First get the transcript list
        const listRes = await fetch(`/api/transcripts/${email}/${meetingId}`);
        const listData = await listRes.json();

        if (listData.success && listData.transcripts.length > 0) {
            const transcriptId = listData.transcripts[0].id;
            
            // Now get the content
            const contentRes = await fetch(`/api/transcript-content/${email}/${meetingId}/${transcriptId}`);
            const vttText = await contentRes.text();
            
            parseAndRenderVTT(vttText);
        } else {
            transcriptViewer.innerHTML = `
                <div class="welcome-screen">
                    <h3>No Transcript Available</h3>
                    <p>This meeting might not have been recorded or transcribed.</p>
                </div>
            `;
        }
    } catch (err) {
        transcriptViewer.innerHTML = `<p style="color: red; padding: 20px;">Error loading transcript: ${err.message}</p>`;
    } finally {
        loader.style.display = 'none';
    }
}

function parseAndRenderVTT(vttText) {
    transcriptViewer.innerHTML = '';
    
    // Simple VTT Parser logic
    const lines = vttText.split('\n');
    let currentLine = null;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        
        // Skip header
        if (line === 'WEBVTT' || !line) continue;

        // Check for timestamp (00:00:00.000 --> 00:00:05.000)
        if (line.includes('-->')) {
            currentLine = { time: line };
            continue;
        }

        // If we have a timestamp, the next line is the text
        if (currentLine && line) {
            const speakerSeparator = line.indexOf(':');
            let speaker = 'Unknown';
            let text = line;

            if (speakerSeparator > -1) {
                speaker = line.substring(0, speakerSeparator);
                text = line.substring(speakerSeparator + 1).trim();
            }

            const lineEl = document.createElement('div');
            lineEl.className = 'transcript-line';
            lineEl.innerHTML = `
                <div class="speaker">${speaker} <span class="time">${currentLine.time.split(' --> ')[0]}</span></div>
                <div class="text">${text}</div>
            `;
            transcriptViewer.appendChild(lineEl);
            currentLine = null;
        }
    }
}

// Initialize
checkAuth();
