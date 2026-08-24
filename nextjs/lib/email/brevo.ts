type BrevoMessage = {
  to: { email: string; name?: string }[];
  subject: string;
  textContent: string;
  htmlContent: string;
  tags?: string[];
  senderName?: string;
};

export async function sendBrevoEmail({ senderName = 'Espina Trade', ...message }: BrevoMessage) {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) throw new Error('Email delivery is not configured.');

  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': apiKey, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      sender: { name: senderName, email: 'support@espinatrade.com' },
      ...message,
    }),
  });
  if (!response.ok) throw new Error('Email delivery could not be completed.');
}
