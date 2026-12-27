const club = document.querySelector('#club');
const jersey = document.querySelector('#jersey');
const styles = [...document.querySelectorAll('.uniform button')];
function showKit(style) {
  styles.forEach(button => button.setAttribute('aria-pressed', String(style === button)));
  const label = club.selectedOptions[0].textContent.split(' · ')[0] + ' · ' + style.textContent;
  jersey.alt = label + ' uniform';
  jersey.src = 'kits/' + club.value + '-' + styles.indexOf(style) + '.webp';
  document.querySelector('.kit figcaption').textContent = label;
}
club.addEventListener('change', () => showKit(styles.find(b => b.getAttribute('aria-pressed') === 'true')));
styles.forEach(button => button.addEventListener('click', () => showKit(button)));
showKit(styles[0]);
