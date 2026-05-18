
const { products } = database;

const beautyRowElement = document.querySelector(`.row[data-category='beauty']`);

const furnitureRowElement = document.querySelector(`.row[data-category='furniture']`);

const laptopsRowElement = document.querySelector(`.row[data-category='laptops']`);



const beautyProductsLayout = products
  .filter(product => product.category === 'beauty')
  .map(product => ProductComponent(product))
  .map(product => createHtmlTag('div', ['col'], [['data-category', 'beauty']], product)).join('');


const furnitureProductsLayout = products
  .filter(product => product.category === 'furniture')
  .map(product => ProductComponent(product))
  .map(product => createHtmlTag('div', ['col'], [['data-category', 'furniture']], product)).join('');



const laptopsProductsLayout = products
  .filter(product => product.category === 'laptops')
  .map(product => ProductComponent(product))
  .map(product => createHtmlTag('div', ['col'], [['data-category', 'laptops']], product)).join('');

render(beautyRowElement, beautyProductsLayout)
render(furnitureRowElement, furnitureProductsLayout)

render(laptopsRowElement, laptopsProductsLayout)
