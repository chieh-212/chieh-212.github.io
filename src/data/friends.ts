import xzhiyouu from '../assets/xzhiyouu.png';
import wei from '../assets/wei.png';
import cgm from '../assets/cgm.png';

export interface Friend {
    name: string;
    url: string;
    description?: string;
    avatar?: string;
}

// avatar 可用匯入圖片的 .src、圖片網址或 public 下的路徑。省略時自動配像素圖示。
export const friends: Friend[] = [
    {
        name: 'xzhiyouu(Nelson)',
        url: 'https://www.xzhiyouu.idv.tw/about',
        description: 'A super hacker who hacks the whole world orz',
        avatar: xzhiyouu.src,
    },
    {
        name: 'wei_303bc1',
        url: 'https://wei303bc1.fyi/blog/home/',
        description: 'A promising cybersecurity enthusiast who loves cryptography and AI security.',
        avatar: wei.src,
    },
    {
        name: 'Cgm._.97',
        url: 'https://cgm-csie.me/',
        description: 'idk what is 2.718281828459045235360287 and how to describe him(X)',
        avatar: cgm.src,
    },
];
