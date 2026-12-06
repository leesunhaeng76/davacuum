/* 공개 웹용: 견적 바구니 CTA → 메일 본문 자동 구성 (미니앱 원본에는 없는 추가 스크립트) */
(function(){
  var a = document.getElementById('quoteMail');
  if(!a) return;
  a.addEventListener('click', function(){
    var lines = ['DaVACUUM 견적 문의입니다.', ''];
    var items = document.querySelectorAll('#quoteBody .qi');
    Array.prototype.forEach.call(items, function(el, i){
      var nm = el.querySelector('.nm'), mt = el.querySelector('.mt'), amt = el.querySelector('.amt');
      var qty = el.querySelector('.stp span');
      lines.push((i+1) + '. ' + (nm ? nm.textContent.replace(/\s+/g,' ').trim() : '') );
      if(mt) lines.push('   사양: ' + mt.textContent.replace(/\s+/g,' ').trim());
      if(qty) lines.push('   수량: ' + qty.textContent.trim() + '개');
      if(amt) lines.push('   금액: ' + amt.textContent.replace(/\s+/g,' ').trim() + ' (샘플 단가 기준)');
    });
    var sum = document.querySelector('#quoteBody .qsum .tot b');
    if(sum) lines.push('', '합계(VAT 포함, 샘플): ' + sum.textContent.replace(/\s+/g,' ').trim());
    lines.push('', '연락처: ', '회사/담당자: ');
    var href = 'mailto:master@chunghooa.com'
      + '?subject=' + encodeURIComponent('DaVACUUM 견적 문의')
      + '&body=' + encodeURIComponent(lines.join('\n'));
    a.href = href;
  });
})();
