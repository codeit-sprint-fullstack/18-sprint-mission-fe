export const validateArticle = (article) => {
  let isValid = true;

  if (!article) {
    return false;
  }

  if (typeof article.title !== "string" || article.title.trim() === "") {
    isValid = false;
  }

  if (typeof article.content !== "string" || article.content.trim() === "") {
    isValid = false;
  }

  if (typeof article.image !== "string" || article.image.trim() === "") {
    isValid = false;
  }

  return isValid;
};
