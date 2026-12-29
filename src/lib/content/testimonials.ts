/**
 * Opinie klientów.
 *
 * Dodawaj wyłącznie prawdziwe, potwierdzone opinie — z imieniem lub nazwą,
 * pod którą osoba chce być pokazana. Dopóki lista jest pusta, sekcja
 * "Co mówią klienci" nie renderuje się w ogóle.
 */
export type Testimonial = {
  quote: string;
  author: string;
  role?: string;
};

export const testimonials: Testimonial[] = [];
