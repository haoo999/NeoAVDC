import type { Settings } from './types/settings'

export const DEFAULT_SETTINGS: Settings = {
  enabledSites: ['JavBus', 'JavDB', 'Jav321'],
  proxyUrl: '',
  requestIntervalSec: 2,
  folderNaming: 'number',
  groupByActor: false,
  organizeMode: 'inPlace',
  centralLibraryDir: '',
  cropMode: 'right',
  followSubtitles: true,
  removeWatermark: true,
  downloadHdCover: true,
  downloadSamples: false,
  generateNfo: true,
  downloadActorAvatars: false,
  actorAvatarPlatform: 'Kodi',
  skipExistingNfo: true
}
