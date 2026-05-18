function render(element, content) {
  element.innerHTML = content;
}

function insertHtml(element, position, content) {
  element.insertAdjacentHTML(position, content);
}
