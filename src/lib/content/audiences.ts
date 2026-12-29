export type Audience = {
  id: string;
  title: string;
  description: string;
};

export const audiences: Audience[] = [
  {
    id: "local-businesses",
    title: "Lokalne firmy",
    description:
      "Materiały promocyjne, filmy reklamowe i content prezentujący usługi oraz produkty.",
  },
  {
    id: "creators",
    title: "Twórcy",
    description:
      "Montaż filmów i materiałów do rozwoju kanałów oraz mediów społecznościowych.",
  },
  {
    id: "sport-clubs-coaches",
    title: "Kluby sportowe i trenerzy",
    description:
      "Dynamiczne materiały sportowe, treningowe i promocyjne.",
  },
  {
    id: "personal-brands",
    title: "Marki osobiste",
    description:
      "Spójny, estetyczny wizerunek i materiały wspierające komunikację marki osobistej.",
  },
];
