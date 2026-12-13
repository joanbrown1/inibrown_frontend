const DEFAULT_WHATSAPP_PHONE = '+2348023277734'

/** Digits only, with country code (no +). */
export function whatsappDigits(phone: string = DEFAULT_WHATSAPP_PHONE): string {
  return phone.replace(/\D/g, '')
}

export function whatsappChatUrl(
  phone: string = DEFAULT_WHATSAPP_PHONE,
  message?: string,
): string {
  const base = `https://wa.me/${whatsappDigits(phone)}`
  if (!message?.trim()) return base
  return `${base}?text=${encodeURIComponent(message.trim())}`
}

export function formatWhatsAppDisplay(phone: string = DEFAULT_WHATSAPP_PHONE): string {
  const digits = whatsappDigits(phone)
  if (digits.startsWith('234') && digits.length === 13) {
    return `+234 ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9)}`
  }
  return phone
}

export type EnquiryWhatsAppPayload = {
  fullName: string
  email: string
  phone?: string
  country: string
  organisation?: string
  enquiryType: string
  artworkReference?: string
  message: string
}

export function buildEnquiryWhatsAppMessage(values: EnquiryWhatsAppPayload): string {
  const lines = [
    'Hello Ini Brown Studio — I would like to make an enquiry via inibrown.art.',
    '',
    `Name: ${values.fullName}`,
    `Email: ${values.email}`,
  ]

  if (values.phone?.trim()) lines.push(`Phone: ${values.phone.trim()}`)
  lines.push(`Country: ${values.country}`)
  if (values.organisation?.trim()) lines.push(`Organisation: ${values.organisation.trim()}`)
  lines.push(`Enquiry type: ${values.enquiryType}`)
  if (values.artworkReference?.trim()) {
    lines.push(`Artwork of interest: ${values.artworkReference.trim()}`)
  }
  lines.push('', 'Message:', values.message)

  return lines.join('\n')
}
