// Delivery is deliberately outside this review's scope. No network or mailto fallback.
// A future server integration must return an explicit confirmed receipt.
export async function sendEnquiry(payload, transport) {
  if (typeof transport !== 'function') throw new Error('Enquiry delivery is not connected. Your details have not been sent.');
  const receipt = await transport(payload);
  if (receipt?.delivered !== true || typeof receipt.reference !== 'string' || !receipt.reference.trim()) throw new Error('Delivery was not confirmed. Keep your details and try again through an approved contact method.');
  return receipt;
}
