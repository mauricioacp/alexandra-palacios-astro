// Reseñas REALES copiadas del perfil de Google de Alexandra.
// No inventar ni editar el contenido: copiar el texto tal cual aparece en Google.
//
// El orden del array es el orden en la web. Primero voz, luego deglución/disfagia
// y al final el resto, para reforzar el nicho principal de la consulta.
//
// Ejemplo de entrada:
// {
//   name: "Nombre A.",           // como aparece en Google (o nombre + inicial)
//   rating: 5,
//   text: "Texto literal de la reseña...",
//   topic: "voz",
// },

export type TestimonialTopic = "voz" | "deglucion" | "otros";

export interface Testimonial {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  topic: TestimonialTopic;
}

export const testimonials: Testimonial[] = [];

// Perfil público de Google (ver reseñas) y enlace directo para dejar una.
export const googleProfileUrl = "https://share.google/u0xYr6WKjBmDf4VEQ";
export const googleReviewUrl = "/opinion/";
