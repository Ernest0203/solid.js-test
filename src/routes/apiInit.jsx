import { createSignal, createResource, Show } from "solid-js";

async function fetchImage() {
  const res = await fetch("https://dog.ceo/api/breeds/image/random");
  const data = await res.json();
  return data.message;
}

export default function apiInit() {
  const [image, { refetch }] = createResource(fetchImage);

  return (
    <div>
      <h1>🐶 Случайная собака</h1>
      <Show when={image()} fallback={<p>Загрузка...</p>}>
        <img src={image()} alt="dog" width="300" />
      </Show>

      <button onClick={refetch}>Загрузить другую</button>
    </div>
  );
}
