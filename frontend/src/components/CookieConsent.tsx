import React, { useEffect, useState } from 'react'

export default function CookieConsent(){
  const [visible, setVisible] = useState(false)

  useEffect(()=>{
    const accepted = localStorage.getItem('murataj_cookie_accepted')
    if(!accepted) setVisible(true)
  },[])

  function accept(){
    localStorage.setItem('murataj_cookie_accepted','1')
    setVisible(false)
  }

  if(!visible) return null

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 z-50">
      <div className="bg-white rounded-lg p-4 shadow-lg flex flex-col md:flex-row md:items-center gap-3">
        <div className="flex-1 text-sm text-navy-900">
          Ne përdorim cookie për të përmirësuar eksperiencën tuaj dhe për analiza. Pranoni përdorimin e cookie-ve.
        </div>
        <div className="flex gap-2">
          <button onClick={accept} className="btn-primary px-4 py-2 rounded">Prano</button>
          <button onClick={()=>setVisible(false)} className="px-4 py-2 rounded border">Mbyll</button>
        </div>
      </div>
    </div>
  )
}
