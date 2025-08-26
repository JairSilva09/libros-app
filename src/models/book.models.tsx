export type Book = {
  _id?: string;
  titulo: string;
  autor: string;
  anio_pub: string;  // Cambiado de añoPublicacion a anio_pub
  estado: 'disponible' | 'reservado';
  creado_por?: string; // ID del usuario que creó el libro
  __v?: number;
}