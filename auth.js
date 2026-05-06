const { ConfidentialClientApplication } = require('@azure/msal-node');
require('dotenv').config();

const msalConfig = {
  auth: {
    clientId: process.env.AZURE_CLIENT_ID,
    authority: `https://login.microsoftonline.com/${process.env.AZURE_TENANT_ID}`,
    clientSecret: process.env.AZURE_CLIENT_SECRET,
  }
};

const cca = new ConfidentialClientApplication(msalConfig);

/**
 * Fetches an access token for Microsoft Graph using the Client Credentials flow.
 * @returns {Promise<string>} The access token.
 */
async function getAccessToken() {
  // Check if credentials are placeholders or missing
  const isMock = !process.env.AZURE_CLIENT_ID || 
                 process.env.AZURE_CLIENT_ID.includes('xxx') || 
                 process.env.AZURE_CLIENT_SECRET === 'your_secret_value_here';

  if (isMock) {
    console.log('⚠️ Running in MOCK MODE: Using dummy token.');
    return 'mock-access-token';
  }

  try {
    const result = await cca.acquireTokenByClientCredential({
      scopes: ['https://graph.microsoft.com/.default']
    });
    return result.accessToken;
  } catch (error) {
    console.error('Error fetching access token:', error.message);
    throw error;
  }
}

module.exports = {
  getAccessToken
};
