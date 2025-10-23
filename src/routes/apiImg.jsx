import { createSignal } from "solid-js";

function ApiImg() {
  const [imageUrl, setImageUrl] = createSignal(null);
  const [loading, setLoading] = createSignal(false);

  const fetchImage = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://picsum.photos/400");
      setImageUrl(response.url);
    } catch (err) {
      console.error("Ошибка загрузки:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", "font-family": "sans-serif" }}>
      <h2>Solid.js API Image Loader</h2>

      <button onClick={fetchImage} disabled={loading()}>
        {loading() ? "Загрузка..." : "Загрузить картинку"}
      </button>

      <div style={{ marginTop: "20px" }}>
        {imageUrl() && <img src={imageUrl()} alt="random" width="400" />}
      </div>
    </div>
  );
}

export default ApiImg;
