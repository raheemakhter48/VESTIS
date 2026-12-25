(()=>{
  const script=document.currentScript
  const {store,product}=script.dataset
  const origin=new URL(script.src).origin
  const button=document.createElement('button')
  button.type='button'
  button.textContent='Preview in VESTIS'
  const modal=document.createElement('dialog')
  modal.style='width:min(94vw,1050px);border:0;border-radius:18px;background:#f5f2eb'
  const close=document.createElement('button')
  close.type='button'
  close.textContent='Close preview'
  const frame=document.createElement('iframe')
  frame.title='VESTIS fitting studio'
  frame.style='width:100%;height:78vh;border:none'
  modal.append(close,frame)
  script.after(button,modal)
  button.onclick=()=>{
    frame.src=origin+'/embed/'+encodeURIComponent(store)+'?product='+encodeURIComponent(product||'')
    modal.showModal()
  }
  close.onclick=()=>modal.close()
  modal.onclose=()=>frame.src='about:blank'
})()
