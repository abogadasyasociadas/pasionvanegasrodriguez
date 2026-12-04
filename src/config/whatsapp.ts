export const WHATSAPP_PHONE = "573146681669";
export const WHATSAPP_MESSAGE = "Hola, quisiera recibir información sobre sus servicios legales.";

export const getWhatsAppUrl = () =>
    `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
