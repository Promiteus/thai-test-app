import { BuilderParamsItem } from "@/types";
import { Currency } from "./currency";

export const cardsData: BuilderParamsItem[] = [
  {
    id: 1,
    name: 'Роскошная вилла с видом на море в Пхукете',
    ref: 'https://img.prian.ru/2016_10/24/201610240852441918584197o.jpg',
    price: '15000000', // 15 млн THB
    area: 450,
    location: 'Пхукет, Таиланд',
  },
  {
    id: 2,
    name: 'Современная квартира в центре Бангкока',
    ref: 'https://img.prian.ru/2024_03/8/20240308050909105703427o.jpg',
    price: '8500000', // 8.5 млн THB
    area: 120,
    location: 'Бангкок, Таиланд',
  },
  {
    id: 3,
    name: 'Апартаменты у моря в Паттайе',
    ref: 'https://avatars.mds.yandex.net/i?id=84d4397cac2f20d89e20de97b069884fbc39a0c4-8343733-images-thumbs&n=13',
    price: '6500000', // 6.5 млн THB
    area: 85,
    location: 'Паттайя, Таиланд',
  },
  {
    id: 4,
    name: 'Традиционный тайский дом в Чиангмае',
    ref: 'https://avatars.mds.yandex.net/i?id=99679359f07c3eb48e0a1bd441cf2a38_l-16784788-images-thumbs&n=13',
    price: '4500000', // 4.5 млн THB
    area: 200,
    location: 'Чиангмай, Таиланд',
  },
  {
    id: 5,
    name: 'Вилла на Самуи с приватным бассейном',
    ref: 'https://img.prian.ru/2024_04/2/20240402185541308085326o.jpg',
    price: '22000000', // 22 млн THB
    area: 600,
    location: 'Самуи, Таиланд',
   },
  {
    id: 6,
    name: 'Пентхаус с панорамным видом в Бангкоке',
    ref: 'https://img.prian.ru/2024_06/19/2024061916444221001655o.jpg',
    price: '35000000', // 35 млн THB
    area: 300,
    location: 'Бангкок, Таиланд',
  },
  {
    id: 7,
    name: 'Бунгало на пляже Краби',
    ref: 'https://i.pinimg.com/originals/d4/cc/f7/d4ccf7ca7d2017bb3b0907aa5ef77377.jpg',
    price: '3200000', // 3.2 млн THB
    area: 80,
    location: 'Краби, Таиланд',
  },
  {
    id: 8,
    name: 'Инвестиционная квартира в Хуахине',
    ref: 'https://undersunestate.com/media/properties/Exterior_D090_09-c4d0ec2c.webp',
    price: '5500000', // 5.5 млн THB
    area: 70,
    location: 'Хуахин, Таиланд',
  },
  {
    id: 9,
    name: 'Вилла для отдыха на Пангане',
    ref: 'https://ak-d.tripcdn.com/images/200v1a0000019ta3p4837_R_960_660_R5_D.jpg',
    price: '18000000', // 18 млн THB
    area: 400,
    location: 'Панган, Таиланд',
  },
  {
    id: 10,
    name: 'Гостевой дом в Пхи-Пхи',
    ref: 'https://img.prian.ru/2024_11/13/202411131849301419316523o.jpg',
    price: '12000000', // 12 млн THB
    area: 350,
    location: 'Пхи-Пхи, Таиланд',
  }
];

export const visibleByFlag = (visible: boolean | undefined) => {
    if (visible === undefined) {
        return 'visible';
    }
    return `${visible ? 'visible': 'hidden'}`;
}

export const getImmovables = (): Promise<BuilderParamsItem[]> => {
  return new Promise<BuilderParamsItem[]>((resolve, reject) => {
    setTimeout(() => {
      resolve(cardsData); 
    }, 1000);
  });
};