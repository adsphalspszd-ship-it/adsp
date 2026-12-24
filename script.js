const deviceGuides = {
    bp: {
        title: "电子血压计",
        content: "<h3>基础科普</h3><p>家用电子血压计用于测量血压相关数值。测量前安静休息，保持坐姿放松，袖带按说明佩戴在指定位置，手臂有支撑且与心脏大致同高。测量时避免说话和移动，按医务人员建议记录。</p><h3>使用禁忌与注意事项</h3><p>不要在疼痛、明显活动或情绪激动后立即把读数作为判断依据；袖带型号、缠绕方式和测量部位应符合说明书。若测量部位受伤、手术或有特殊情况，先咨询医务人员。异常读数或身体不适时及时寻求专业建议，不自行调整药物。</p>"
    },
    spo2: {
        title: "指夹式血氧仪",
        content: "<h3>基础科普</h3><p>血氧仪通过夹持手指获取相关监测读数。使用前确认设备完好，选择说明书指定手指，保持手部温暖和身体静止，等待读数稳定后记录。</p><h3>使用禁忌与注意事项</h3><p>低温、手部活动、末梢循环状况、指甲油或人工指甲等可能影响结果；不要将单次读数作为自行诊断依据。若读数持续异常或伴随呼吸困难、胸闷等不适，应及时联系医务人员或寻求急救帮助。具体适用人群及限制请查阅说明书。</p>"
    },
    glucose: {
        title: "血糖仪",
        content: "<h3>基础科普</h3><p>使用与仪器匹配且在有效期内的试纸，按说明书完成检测。做好手部清洁，按照设备要求采集血样，并记录测量时间、相关状态和结果，便于与医务人员沟通。</p><h3>使用禁忌与注意事项</h3><p>采血针为个人一次性用品，不得重复使用或与他人共用；试纸应按要求密封保存，避免受潮、高温或污染。手部未清洁、试纸不匹配或采血量不足可能影响结果。不要据此自行改变用药或饮食治疗方案。</p>"
    },
    thermo: {
        title: "电子体温计",
        content: "<h3>基础科普</h3><p>确认设备支持的测量部位和模式，按说明放置探头或对准测量位置，并在规定条件下等待完成提示。记录体温数值、测量部位和时间，便于前后参考。</p><h3>使用禁忌与注意事项</h3><p>不同测量部位、环境和设备模式所得结果可能不同，不宜直接相互替代比较。勿使用损坏的探头或超出说明书规定的清洁方式；为多人使用时按要求清洁消毒。对测量结果有疑问或伴有不适，请咨询医务人员。</p>"
    },
    oxygen: {
        title: "家用制氧设备",
        content: "<h3>基础科普</h3><p>制氧设备应在医务人员评估或处方指导下使用。按照说明书放置设备，确保进气口和散热空间通畅，并依指导完成滤网清洁、维护和运行状态检查。</p><h3>使用禁忌与注意事项</h3><p>不得自行设定或调整氧流量、使用时长，不得以设备替代必要的医疗诊治。氧气助燃，设备及供氧部件应远离明火、火花、吸烟和热源；避免油脂类物质接触。设备异常、供氧中断或身体不适时，应按专业指导处理并及时联系医务人员。</p>"
    },
    nebulizer: {
        title: "家用雾化器",
        content: "<h3>基础科普</h3><p>雾化器将符合医嘱的药液雾化供吸入使用。仅按医务人员指导使用指定药物和剂量，并按设备说明安装配件、保持适当坐姿和完成使用后清洁。</p><h3>使用禁忌与注意事项</h3><p>不得自行添加药物、改变剂量或与他人共用个人接触配件。使用前确认配件清洁、干燥且无破损；清洁和消毒方式按说明书执行。若使用过程中出现不适、呼吸困难或设备异常，应停止操作并寻求专业帮助。</p>"
    }
};

const modal = document.getElementById("deviceModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeButton = modal.querySelector(".modal-close");
let lastFocusedElement = null;

function openGuide(key) {
    const guide = deviceGuides[key];
    if (!guide) return;
    lastFocusedElement = document.activeElement;
    modalTitle.textContent = guide.title;
    modalBody.innerHTML = guide.content;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeButton.focus();
}

function closeGuide() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedElement) lastFocusedElement.focus();
}

document.querySelectorAll("[data-device]").forEach((button) => {
    button.addEventListener("click", () => openGuide(button.dataset.device));
});
closeButton.addEventListener("click", closeGuide);
modal.addEventListener("click", (event) => {
    if (event.target === modal) closeGuide();
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) closeGuide();
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "关闭导航菜单" : "打开导航菜单");
    menuToggle.textContent = isOpen ? "×" : "☰";
});
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "打开导航菜单");
        menuToggle.textContent = "☰";
    });
});
