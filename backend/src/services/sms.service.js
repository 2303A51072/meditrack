const twilio = require('twilio');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_PHONE_NUMBER;

async function sendSms(to, message) {
  if (!to) {
    throw new Error('Recipient phone number is required to send SMS');
  }

  const body = message.trim();

  if (!accountSid || !authToken || !fromNumber) {
    const reason = 'Twilio configuration missing. Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_PHONE_NUMBER in backend/.env.';
    console.warn(`[SMS disabled] ${reason}`);
    console.log('[SMS fallback] to=%s message=%s', to, body);
    return { sent: false, reason };
  }

  const client = twilio(accountSid, authToken);
  const sms = await client.messages.create({
    body,
    from: fromNumber,
    to,
  });

  console.log(`SMS sent to ${to}: ${sms.sid}`);
  return { sent: true, sid: sms.sid };
}

module.exports = {
  sendSms,
};
