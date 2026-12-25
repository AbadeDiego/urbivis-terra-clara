const url = new URL(process.env["SITE_URL"] || "https://urbivis.com.br/");
if (url.protocol !== "https:" || url.href !== url.origin + "/")
  throw Error("SITE_URL deve ser a origem HTTPS do site");
export const origin = url.href;
export const title = "Urbivis | Cadastro imobiliário para prefeituras";
export const description =
  "Crie ou atualize o cadastro imobiliário do seu município com imagens de satélite. Explore exemplos de mudanças em lotes e fale com a equipe do Urbivis.";
export const whatsapp = "https://wa.me/5587988758805?text=";
export const message =
  "Olá! Quero conhecer o Urbivis e entender como criar ou atualizar o cadastro imobiliário do meu município.";
