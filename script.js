// Mirror of password_checker.py logic
function checkPasswordStrength(password){
  if(password.length < 8){
    return {level:'weak', message:'Weak: Password must be at least 8 characters'};
  }

  if(!/[0-9]/.test(password)){
    return {level:'weak', message:'Weak: Password must contain a digit'};
  }

  if(!/[A-Z]/.test(password)){
    return {level:'weak', message:'Weak: Password must contain an uppercase character'};
  }

  if(!/[!@#$%^&*()_+\-={}|\\:;"'<>\.,]/.test(password)){
    return {level:'medium', message:'Medium: Password must contain a special character'};
  }

  return {level:'strong', message:'Strong: Your password is secured!'};
}

document.addEventListener('DOMContentLoaded', ()=>{
  const pwd = document.getElementById('password');
  const btn = document.getElementById('checkBtn');
  const res = document.getElementById('result');

  function show(){
    const {level,message} = checkPasswordStrength(pwd.value || '');
    res.textContent = message;
    res.className = 'result ' + level;
  }

  btn.addEventListener('click', show);
  pwd.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') show(); });
});
