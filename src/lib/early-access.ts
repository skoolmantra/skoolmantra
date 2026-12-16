export const EARLY_ACCESS_WHATSAPP_NUMBER = "919335619629";

export const INDIAN_STATES_AND_UTS: string[] = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

export interface EarlyAccessSubmission {
  schoolName: string;
  ownerName: string;
  mobile: string;
  city: string;
  state: string;
}

export function buildEarlyAccessWhatsAppUrl(
  data: EarlyAccessSubmission
): string {
  const message = `Hello SkoolMantra Team! 👋

I would like to request FREE EARLY ACCESS to SCHOOL OS.

🏫 School Name: ${data.schoolName}
👤 Principal / Owner Name: ${data.ownerName}
📱 Mobile Number: +91 ${data.mobile}
📍 City: ${data.city}
🗺️ State: ${data.state}

Please guide me through the Early Access process.

Thank you!`;

  return `https://wa.me/${EARLY_ACCESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}
