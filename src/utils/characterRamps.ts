import { CharacterRampKey } from '../types';

export const CHARACTER_RAMPS: Record<CharacterRampKey, { name: string; ramp: string }> = {
  classic: {
    name: 'Classic (10 chars)',
    ramp: '@%#*+=-:. ',
  },
  detailed: {
    name: 'Detailed (70 chars)',
    ramp: '$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,"^`\'. ',
  },
  blocks: {
    name: 'Shaded Blocks',
    ramp: '█▇▆▅▄▃▂ ░',
  },
  binary: {
    name: 'Binary Code',
    ramp: '10 ',
  },
  matrix: {
    name: 'Matrix Glyphs',
    ramp: 'ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ ',
  },
  minimal: {
    name: 'Minimalist',
    ramp: '#*+-. ',
  },
  hearts: {
    name: 'Hearts & Stars',
    ramp: '█▓▒♥★✧✦· ',
  },
  custom: {
    name: 'Custom',
    ramp: '@#*+=. ',
  },
};
