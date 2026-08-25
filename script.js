document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector("button");

  if (!button) return;

  button.addEventListener("click", () => {
    const urlInput = document.querySelector("input");

    if (!urlInput || !urlInput.value.trim()) {
      alert("Please paste a YouTube video URL first!");
      return;
    }

    button.disabled = true;
    button.textContent = "Analyzing video...";

    setTimeout(() => {
      button.textContent = "Generating Shorts...";

      setTimeout(() => {
        button.disabled = false;
        button.textContent = "Generate Viral Shorts";

        alert(
          "Demo complete! ViralCut AI found the best moments. " +
          "Real video processing will be connected next."
        );
      }, 2000);
    }, 2000);
  });
});
