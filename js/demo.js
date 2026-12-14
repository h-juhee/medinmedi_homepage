const panel = document.querySelector("#demo-panel");
function showPanel(title, copy, action) {
  panel.querySelector("h2").textContent = title;
  panel.querySelector("p").textContent = copy;
  panel.querySelector("button").textContent = action;
  panel.showModal();
}
panel.querySelector("button").onclick = () => panel.close();
panel.onclose = () => {
  panel.querySelector("p").textContent = "";
};
const mockApi = {
  async login() {
    return [
      "루멘 치과 · 진료 안내 페이지 개편 · 검토 중",
      "리버 치과 · 개원 안내 책자 디자인 · 신규",
    ];
  },
};
document.querySelector(".demo-login").onclick = async () => {
  const samples = await mockApi.login();
  showPanel("데모 관리자 · 가상 문의 2건", samples.join("\n"), "로그아웃");
};
document.querySelectorAll("[data-preview]").forEach((link) => {
  link.onclick = (e) => {
    e.preventDefault();
    const card = link.closest("article,li");
    showPanel(
      card.querySelector("h3,span").textContent,
      card.querySelector("p")?.innerText ||
        "진료 소개와 예약 안내를 위한 반응형 웹 디자인 시안입니다.",
      "닫기",
    );
  };
});
