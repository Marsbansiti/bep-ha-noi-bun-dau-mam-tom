const guide = (() => {
  let portions = 4;
  let ingredient = -1;
  let step = 0;
  let vi = false;
  const choose = (en, vn) => vi ? vn : en;
  const amount = base => base * portions / 4;
  const garnish = () => choose(
    `For the dip, use ${portions} tbsp fermented shrimp paste, ${portions} tsp sugar, ${portions} calamansi or ${amount(2)} ${portions === 2 ? "lime" : "limes"}, ${amount(2)} fresh red ${portions === 2 ? "chili" : "chilies"} and ${amount(2)} tsp neutral oil.`,
    `Để pha mắm, chuẩn bị ${portions} thìa canh mắm tôm, ${portions} thìa cà phê đường, ${portions} quả quất hoặc ${amount(2)} quả chanh, ${amount(2)} quả ớt tươi và ${amount(2)} thìa cà phê dầu ăn.`
  );
  const tray = () => [
    [29,73,choose("Pressed rice noodles","Bún lá"),amount(800)+" g",choose(
      "Look for bún lá, fresh rice vermicelli pressed into sheets. Loose cooked vermicelli also works. Drain well and twist into little nests.",
      "Chọn bún lá trắng mềm, sợi bún ép vừa phải. Nếu dùng bún rối, để ráo rồi cuộn thành từng phần nhỏ vừa gắp.")],
    [30,25,choose("Firm tofu","Đậu phụ"),amount(600)+" g",choose(
      "Choose plain, water-packed tofu that holds its shape when sliced. You’ll also need enough neutral oil to cover the bottom of your pan by 1 cm.",
      "Chọn đậu phụ trắng mềm nhưng không bở, cắt miếng không bị vỡ. Chuẩn bị thêm dầu ăn đủ để ngập đáy chảo khoảng 1 cm.")],
    [82,54,choose("Boneless pork leg","Thịt chân giò"),amount(400)+" g",choose(
      "A single piece of pork leg with a little fat gives tender slices. Ask for the bone to be removed and have a pinch of salt ready for the water.",
      "Chọn miếng chân giò rút xương có cả nạc và mỡ để thịt luộc mềm, không bị khô. Chuẩn bị một nhúm muối cho vào nước luộc.")],
    [60,80,choose("Green rice patties","Chả cốm"),amount(300)+" g",choose(
      "Chả cốm is a pork patty studded with young green rice flakes. Use fully cooked patties, ready to crisp in the pan.",
      "Dùng chả cốm đã hấp chín, có hạt cốm dẻo xen lẫn giò lợn. Chỉ cần rán lại cho vàng thơm.")],
    [14,50,choose("Cucumber","Dưa chuột"),amount(2)+choose(" small"," quả"),choose(
      "Small, firm cucumbers give a cool snap between bites of fried tofu. Leave the peel on for crunch.",
      "Chọn dưa chuột nhỏ, chắc tay. Rửa sạch, để cả vỏ cho giòn, ăn xen với đậu rán nóng.")],
    [68,25,choose("Perilla & Vietnamese balm","Tía tô và kinh giới"),amount(80)+" g",choose(
      "Use a mix of purple perilla (tía tô) and bright green Vietnamese balm (kinh giới). Add mint if you like.",
      "Trộn lá tía tô và kinh giới, nhặt bỏ phần cọng già. Có thể thêm vài lá húng theo sở thích.")],
    [50,50,choose("Shrimp paste dip","Mắm tôm pha"),portions+choose(" tbsp paste"," thìa canh"),garnish()]
  ];
  const method = () => [
    [choose("Simmer the pork","Luộc thịt chân giò"), choose(
      "Cover the pork with water, add a pinch of salt and bring to a boil. Lower to a gentle simmer and skim off the foam. Start checking after 20 minutes. Cook until tender and at least 63°C (145°F) in the thickest part. Rest for at least 3 minutes, then slice thinly across the grain.",
      "Cho thịt vào nồi, đổ ngập nước, thêm một nhúm muối rồi đun sôi. Hạ lửa liu riu, hớt bọt và bắt đầu kiểm tra sau 20 phút. Luộc đến khi thịt mềm và nhiệt độ ở phần dày nhất đạt ít nhất 63°C. Để thịt nghỉ ít nhất 3 phút rồi thái lát mỏng ngang thớ.")],
    [choose("Prepare the greens and noodles","Sơ chế rau và bún"),choose(
      "While the pork simmers, rinse the herbs and cucumber under running water. Spin or pat the leaves dry and slice the cucumber on the diagonal. Cut the fresh bún lá into bite-sized squares with kitchen scissors.",
      "Trong lúc luộc thịt, rửa rau thơm và dưa chuột dưới vòi nước. Vẩy rau cho ráo, thái dưa chuột thành lát chéo. Dùng kéo cắt bún lá thành từng miếng vuông vừa ăn.")],
    [choose("Whisk the mắm tôm","Pha mắm tôm"),choose(
      `Warm ${amount(2)} tsp oil in a small pan over low heat. Stir in ${portions} tbsp shrimp paste, ${portions} tsp sugar and ${portions} tbsp water. Bring to a gentle simmer for 2 minutes. Tip into a bowl. Juice ${portions} calamansi, then whisk in the juice a little at a time until tangy and foamy. Finish with sliced chili.`,
      `Làm nóng ${amount(2)} thìa cà phê dầu ăn trong chảo nhỏ trên lửa nhẹ. Cho ${portions} thìa canh mắm tôm, ${portions} thìa cà phê đường và ${portions} thìa canh nước vào khuấy đều. Đun sôi nhẹ 2 phút rồi trút ra bát. Vắt ${portions} quả quất, bỏ hạt, cho nước cốt vào từng ít một và đánh bông. Thêm vài lát ớt tươi.`)],
    [choose("Crisp the chả cốm","Rán chả cốm"),choose(
      "Heat a thin layer of oil in a heavy pan over medium heat. Cook the prepared patties for 2–3 minutes per side, until hot throughout and golden at the edges. Drain on a rack, then cut into thick strips.",
      "Làm nóng một lớp dầu mỏng trong chảo trên lửa vừa. Rán chả cốm đã chín khoảng 2–3 phút mỗi mặt cho nóng đều, vàng cạnh. Gắp ra giá cho ráo dầu, sau đó thái thành từng miếng dài.")],
    [choose("Fry the tofu until golden","Rán đậu vàng giòn"),choose(
      "Cut the tofu into 3 cm pieces and pat them dry on all sides. Add enough oil to the pan to reach 1 cm deep. Heat over medium-high until shimmering. Fry in small batches, turning as each side turns golden, about 5–7 minutes per batch. Drain and serve straight away.",
      "Cắt đậu thành miếng khoảng 3 cm rồi thấm khô các mặt. Thêm dầu vào chảo cho ngập đáy khoảng 1 cm, đun lửa vừa lớn đến khi mặt dầu hơi gợn. Rán từng mẻ nhỏ, lật khi mỗi mặt đã vàng, khoảng 5–7 phút mỗi mẻ. Gắp ra cho ráo dầu và dọn ngay.")]
  ];
  const list = document.querySelector('#ingredients-list');
  const steps = document.querySelector('#steps');
  const map = document.querySelector('#hotspots');
  const less = document.querySelector('.subtract');
  const more = document.querySelector('.add');
  function fold(container, prefix, i, action) {
    const el = document.createElement('div');
    el.className = 'fold';
    el.innerHTML = `<h3><button type="button" id="${prefix}-${i}" aria-expanded="false" aria-controls="${prefix}-text-${i}">${prefix === 'step' ? '<span class="step-n">'+String(i+1).padStart(2,'0')+'</span>' : ''}<span class="name"></span>${prefix === 'item' ? '<span class="amount"></span>' : ''}<span aria-hidden="true" class="cross"></span></button></h3><div id="${prefix}-text-${i}" class="fold-body" aria-hidden="true"><div><p></p></div></div>`;
    el.querySelector('button').addEventListener('click',action);
    container.append(el);
    return el;
  }
  function toggle(el, isOpen) {
    el.querySelector('button').setAttribute('aria-expanded', isOpen);
    const content = el.querySelector('.fold-body');
    content.classList.toggle('open',isOpen);
    content.setAttribute('aria-hidden', !isOpen);
  }
  function selectIngredient(index, fromTray) {
    ingredient = ingredient === index ? -1 : index;
    items.forEach((item,i) => {
      const active = ingredient === i;
      toggle(item,active);
      map.children[i].setAttribute('aria-pressed', active);
    });
    if (fromTray && ingredient >= 0) {
      const item = items[index];
      const pos = item.getBoundingClientRect();
      if (pos.bottom+130 > innerHeight || pos.top < 60) item.scrollIntoView({block: 'center'});
      item.querySelector('button').focus({preventScroll:true});
    }
  }
  const items=tray().map(([x,y],i) => {
    const spot = document.createElement('button');
    spot.className='marker';
    spot.type='button';
    spot.setAttribute('aria-controls','item-text-'+i);
    spot.setAttribute('aria-pressed','false');
    spot.innerHTML='<span class="cross" aria-hidden="true"></span>';
    spot.style.cssText='--x:'+x+'%;--y:'+y+'%';
    map.append(spot);
    spot.addEventListener('click', () => selectIngredient(i,true));
    return fold(list,'item',i, () => selectIngredient(i,false));
  });
  const directions=method().map((_,i) => fold(steps,'step',i,() => {
    step = step === i ? -1 : i;
    directions.forEach((el,index) => toggle(el, index === step));
  }));
  function render(lang=vi) {
    vi = lang;
    document.querySelectorAll('.count').forEach(el => el.textContent=choose('Serves '+portions,portions+' người'));
    more.disabled = portions===8;
    less.disabled = portions===2;
    tray().forEach(([x,y,name,qty,detail],i) => {
      const el = items[i];
      el.querySelector('.name').textContent = name;
      el.querySelector('.amount').textContent = qty;
      el.querySelector('p').textContent = detail;
      map.children[i].setAttribute('aria-label',name);
      map.children[i].title=name;
      toggle(el,i===ingredient);
    });
    method().forEach(([name,detail],i)=>{
      const el=directions[i];
      el.querySelector('.name').textContent=name;
      el.querySelector('p').textContent=detail;
      toggle(el,i===step);
    });
  }
  more.addEventListener('click', () => { if(portions<8) portions+=2; render() });
  less.addEventListener('click', () => { if(portions>2) portions-=2; render() });
  document.querySelector('#print').addEventListener('click', () => window.print());
  return {render};
})();
