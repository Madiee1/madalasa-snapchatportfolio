// Drop files into src/assets with these names and rebuild. No code changes needed.
//   bitmoji.png            main Bitmoji (transparent PNG)
//   bitmoji-wave.png       optional waving pose
//   bitmoji-laptop.png     optional sitting pose
//   resume.pdf             your resume
//   screens/project-1.png  ... project-4.png  (screenshots)
const files = import.meta.glob('../assets/**/*.{png,jpg,jpeg,webp,pdf}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const find = (stem: string) =>
  Object.entries(files).find(([path]) => path.replace(/\.\w+$/, '') === `../assets/${stem}`)?.[1]

export const bitmoji = {
  main: find('bitmoji'),
  wave: find('bitmoji-wave') ?? find('bitmoji'),
  laptop: find('bitmoji-laptop') ?? find('bitmoji'),
}
export const resume = find('resume')
export const photo = find('photo')
export const walking = find('bitmoji-walk')
export const stickers = ([
  ['1-thinking', 'thinking it through'], ['2-thumbs-up', 'ship it'], ['3-heart', 'made with care'],
  ['4-excited', 'new idea!'], ['5-wink', 'say hello'], ['6-finger-hearts', 'thank you'],
] as const).flatMap(([file, caption]) => { const src = find(`stickers/${file}`); return src ? [{ src, caption }] : [] })
export const screenshot = (id: number) => find(`screens/project-${id}`)
