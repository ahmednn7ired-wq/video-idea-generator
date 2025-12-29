const btn = document.getElementById("generateBtn");
const result = document.getElementById("result");

btn.addEventListener("click", async () => {
  const platform = document.getElementById("platform").value;
  const topic = document.getElementById("topic").value;

  if (!topic) {
    alert("Введите тему");
    return;
  }

  result.classList.remove("hidden");
  result.textContent = "⏳ Генерируем идею...";

  try {
    const response = await fetch("/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ platform, topic })
    });

    const data = await response.json();
    result.textContent = data.text;

  } catch (error) {
    result.textContent = "❌ Ошибка генерации";
    console.error(error);
  }
});
