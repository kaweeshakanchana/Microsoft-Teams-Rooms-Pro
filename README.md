# Teams Transcript Prototype Backend

This is a prototype backend for fetching Microsoft Teams meeting transcripts using the Microsoft Graph API.

## Prerequisites

1.  **Azure App Registration**: Follow "Part A, B, and C" of your guide.
2.  **API Permissions**: Ensure `OnlineMeetingTranscript.Read.All`, `OnlineMeeting.Read.All`, and `User.Read.All` are granted with Admin Consent.
3.  **Application Access Policy**: Ensure you have run the PowerShell commands from "Part D" of your guide.

## Mock Mode (Testing without Azure)

If you haven't set up the Azure credentials yet, the app will automatically enter **Mock Mode**. 
- It uses dummy data from `mockData.js`.
- It serves the content from `sample.vtt`.
- You can test all endpoints using placeholder emails and IDs.

## Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Configure Environment**:
    Open `.env` and replace the placeholders with your actual Azure values:
    *   `AZURE_TENANT_ID`
    *   `AZURE_CLIENT_ID`
    *   `AZURE_CLIENT_SECRET`

## Running the Server

```bash
node server.js
```

The server will start on `http://localhost:3001`.

## API Endpoints

| Endpoint | Description |
| :--- | :--- |
| `GET /api/auth-test` | Verifies that the server can fetch an access token from Azure. |
| `GET /api/meetings/:email` | Lists all online meetings for the specified user email. |
| `GET /api/transcripts/:email/:meetingId` | Lists all transcripts available for a specific meeting. |
| `GET /api/transcript-content/:email/:meetingId/:transcriptId` | Downloads the `.vtt` transcript content. |

## Troubleshooting

*   **403 Forbidden**: Usually means Admin Consent was not granted in Azure, or the PowerShell Application Access Policy was not applied (or has not propagated yet—wait 30 mins).
*   **401 Unauthorized**: Check your Client Secret or Tenant ID in the `.env` file.
*   **Empty Meeting List**: Ensure the meeting was scheduled via the Calendar and not an ad-hoc "Meet Now" call.
