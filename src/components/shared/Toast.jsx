import { useState } from "react";

function Toast({toastMsg}) {
  const [toast, setToast] = useState(false);

  return (
    <>
      <div className="flex fixed z-10 shadow-lg shadow-[var(--color-espresso)]/15 top-20 items-center justify-center left-2 bg-[var(--color-sand)] border border-[var(--color-champagne)] w-xs h-lg rounded-lg">
          <h1 className="text-[var(--color-espresso)] font-medium">{toastMsg}</h1>
      </div>
    </>
  ) 
}

export default Toast;