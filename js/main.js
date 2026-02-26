const chooseColor = document.querySelectorAll('.choose__color-btn'); 
// нашли все кнопки на нашем сайте. Кнопки списка в header.

const contentItem = document.querySelectorAll('.content-item');
// нашли весь контент который должен меняться. Это все изображения наушников


chooseColor.forEach((element) => {
  element.addEventListener('click', open)
})
// пробегаемся по кнопкам циклом, чтобы отслеживать событие клика. Добавляем прослушиватель после которого срабатывает функция.

function open(evt) {
  const target = evt.currentTarget;
  // находим тот элемент, с которым произошло событие click. Для этого используем метод currentTarget. И помещаем в переменную этот элемент.
  const button = target.dataset.button;
  // нужно чтобы понять содержимое кнопки. Как я понял мы запихнем в переменную button то что лежит в селекторе data.
  const contentActive = document.querySelectorAll(`.${button}`);
  // помещаем значение из data селектора в переменную contentActive

  chooseColor.forEach((item) => {
    item.classList.remove('choose__color-btn--active')
  })
  // удаляем класс активности

  target.classList.add('choose__color-btn--active')
  // добавляем класс элементу помещенному в переменную target

  contentItem.forEach((item) => {
    item.classList.remove('content-item-active')
  });

  contentActive.forEach((item) => {
    item.classList.add('content-item-active')
  })
  // добавляем элементу класс активности. 
}