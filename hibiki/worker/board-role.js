// REMITECH のサーバー（remitech-chores の /board/me）に、同じログインの札で役割を聞く。答えがない時は、役割なし
export async function boardRole(env, project, auth) {
  if (!env.HUB || !["remitech", "nacha"].includes(project)) return "";
  try {
    const r = await env.HUB.fetch("https://remitech-chores/board/me", { headers: { Authorization: auth || "" } });
    const level = r.ok ? (await r.json()).level : "";
    return level === "admin" && project === "remitech" ? "admin" : level === "admin" || level === "staff" ? "member" : "";
  } catch (e) { return ""; }
}
