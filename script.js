(function(){
  /* Tabs */
  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  function pick(i,focus){
    tabs.forEach(function(t,j){
      var on=i===j;
      t.setAttribute('aria-selected',on);
      t.tabIndex=on?0:-1;
      document.getElementById(t.getAttribute('aria-controls')).hidden=!on;
    });
    if(focus)tabs[i].focus();
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){pick(i,false)});
    t.addEventListener('keydown',function(e){
      var n=tabs.length;
      if(e.key==='ArrowRight'){e.preventDefault();pick((i+1)%n,true)}
      else if(e.key==='ArrowLeft'){e.preventDefault();pick((i+n-1)%n,true)}
      else if(e.key==='Home'){e.preventDefault();pick(0,true)}
      else if(e.key==='End'){e.preventDefault();pick(n-1,true)}
    });
  });

  /* Impact calculator */
  var sl=document.getElementById('bpw');
  function fmt(n){return Math.round(n).toLocaleString('en-PK')}
  function calc(){
    var m=sl.value*4.3;
    document.getElementById('bpwv').textContent=fmt(sl.value);
    document.getElementById('s-kg').textContent=fmt(m)+' kg';
    document.getElementById('s-stu').textContent='Rs '+fmt(m*600);
    document.getElementById('s-bak').textContent='Rs '+fmt(m*200);
    document.getElementById('s-us').textContent='Rs '+fmt(m*60);
    document.getElementById('s-goal').textContent=Math.round(m/500*100)+'%';
  }
  sl.addEventListener('input',calc);
  calc();

  /* Waitlist form */
  var form=document.getElementById('wl');
  var rules={
    name:function(v){return v.trim().length>=2&&/^[A-Za-z\u0600-\u06FF][A-Za-z\u0600-\u06FF .'-]*$/.test(v.trim())?'':'Enter your full name (letters only, at least 2).'},
    email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())?'':'Enter an email like name@example.com.'},
    phone:function(v){return /^(03\d{2}-?\d{7}|\+923\d{2}-?\d{7})$/.test(v.replace(/\s/g,''))?'':'Enter a Pakistani mobile number like 0300-1234567.'},
    area:function(v){return v?'':'Choose where you live or study.'}
  };
  function show(id,msg){
    var el=document.getElementById(id);
    document.getElementById('e-'+id).textContent=msg;
    el.setAttribute('aria-invalid',msg?'true':'false');
  }
  Object.keys(rules).forEach(function(id){
    document.getElementById(id).addEventListener('blur',function(){show(id,rules[id](this.value))});
  });
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var bad=null;
    Object.keys(rules).forEach(function(id){
      var m=rules[id](document.getElementById(id).value);
      show(id,m);
      if(m&&!bad)bad=id;
    });
    var ok=document.getElementById('ok');
    document.getElementById('e-ok').textContent=ok.checked?'':'Tick the box so we can contact you.';
    if(!ok.checked&&!bad)bad='ok';
    if(bad){document.getElementById(bad).focus();return}
    var entry={name:document.getElementById('name').value.trim(),email:document.getElementById('email').value.trim(),phone:document.getElementById('phone').value.trim(),area:document.getElementById('area').value,at:new Date().toISOString()};
    try{
      var list=JSON.parse(localStorage.getItem('bachat-waitlist')||'[]');
      list.push(entry);
      localStorage.setItem('bachat-waitlist',JSON.stringify(list));
    }catch(err){}
    form.style.display='none';
    var d=document.getElementById('done');
    d.textContent='You’re on the list, '+entry.name.split(' ')[0]+'. We’ll message '+entry.email+' when the '+entry.area+' pilot opens.';
    d.style.display='block';
    d.focus();
  });
})();
