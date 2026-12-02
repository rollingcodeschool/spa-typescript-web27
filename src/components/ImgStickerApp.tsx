import type { Sticker } from "../types";

interface Props {
  sticker: Sticker;
  guardarSticker: (id: number) => void;
}

const ImgStickerApp = ({ sticker, guardarSticker }: Props) => {
  return (
    <picture
      className="flex justify-center"
      onClick={() => guardarSticker(sticker.id)}
      style={{ cursor: "pointer" }}
    >
      <img className="sticker-img" src={sticker.url} alt={sticker.nombre} />
    </picture>
  );
};

export default ImgStickerApp;
