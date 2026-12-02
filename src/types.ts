export type Rol = "admin" | "user";

export interface Sticker {
  id: number;
  nombre: string;
  detalle: string;
  url: string;
}

export type StickerResumen = Pick<Sticker, "id" | "nombre" | "url">;

export interface User {
  id: number;
  correo: string;
  rol: Rol;
}

export interface UserRecord extends User {
  password: string;
}

export interface Favorite {
  id: number;
  idUser: number;
  idSticker: number;
  nombre: string;
  imagen: string;
}

export type Result =
  | { ok: true; message: string }
  | { ok: false; message: string };
