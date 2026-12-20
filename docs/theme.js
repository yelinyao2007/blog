const root=document.documentElement;
try{root.classList.toggle('dark',localStorage.getItem('lynn-theme')==='dark')}catch{}
document.addEventListener('DOMContentLoaded',()=>{
  const button=document.querySelector('#theme')
  function refresh(){
    const dark=root.classList.contains('dark')
    button.textContent=dark?'☀':'☾'
    button.setAttribute('aria-label',dark?'切换浅色主题':'切换深色主题')
  }
  refresh()
  button.onclick=()=>{
    root.classList.toggle('dark')
    refresh()
    try{localStorage.setItem('lynn-theme',root.classList.contains('dark')?'dark':'light')}catch{}
  }
})
