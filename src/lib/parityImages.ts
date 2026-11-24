const PARITY_TO_LOCAL_MEDIA: Record<string, string> = {
  '/parity/img/12267902.jpg': '/media/service-roads.jpg',
  '/parity/img/16120138.jpg': '/media/project-black-perch.jpg',
  '/parity/img/25559747.jpg': '/media/equip-excavator.jpg',
  '/parity/img/27390316.jpg': '/media/equip-roller.jpg',
  '/parity/img/29989994.jpg': '/media/project-pin-hideout.jpg',
  '/parity/img/33566707.jpg': '/media/service-cabro.jpg',
  '/parity/img/33719014.jpg': '/media/service-building.jpg',
  '/parity/img/34188582.jpg': '/media/statement-keys.jpg',
  '/parity/img/35612209.jpg': '/media/project-dukes.jpg',
  '/parity/img/37333412.jpg': '/media/hero-roads.jpg',
  '/parity/img/40736607.jpg': '/media/cta-site.jpg',
  '/parity/img/5298215.jpg': '/media/why-crew.jpg',
  '/parity/img/7851904.jpg': '/media/service-interior.jpg',
  '/parity/img/8809464.jpg': '/media/equip-grader.jpg',
  '/parity/img/8809466.jpg': '/media/statement-machines.jpg',
  '/parity/img/8961070.jpg': '/media/service-pm.jpg',
}

/**
 * Returns /parity/img/<id>.jpg in parity mode, or maps it to the matching
 * local /media/*.jpg fallback in live production mode.
 */
export function resolveParityImg(src: string, parityMode = false): string {
  if (parityMode) return src
  return PARITY_TO_LOCAL_MEDIA[src] || src
}
