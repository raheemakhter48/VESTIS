export function toggleErrorState() {
  const box = document.getElementById("error-recovery-box");
  box.classList.toggle("hidden");
}
export function retryGeneration() {
  const box = document.getElementById("error-recovery-box");
  box.classList.add("hidden");
}
