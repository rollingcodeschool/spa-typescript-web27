const ImgStickerApp = ({ sticker, guardarSticker }) => {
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
