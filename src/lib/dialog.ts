import type { Attachment } from 'svelte/attachments'

// Stands in for closedby="any", which Safari lacks
export const closeOnOutsideClick: Attachment<HTMLDialogElement> = (dialog) => {
  const onclick = (e: MouseEvent) => {
    // padding clicks also target the dialog, so compare against its box
    const { left, right, top, bottom } = dialog.getBoundingClientRect()
    const inside =
      e.clientX >= left && e.clientX <= right && e.clientY >= top && e.clientY <= bottom
    if (e.target === dialog && !inside) dialog.close()
  }
  dialog.addEventListener('click', onclick)
  return () => dialog.removeEventListener('click', onclick)
}
