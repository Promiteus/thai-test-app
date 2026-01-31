import { BuilderParamsItem } from "@/types";

export const cardsData: BuilderParamsItem[] = [
  {
    id: 1,
    name: 'Роскошная вилла с видом на море в Пхукете',
    ref: 'https://www.example.com/property/1',
    price: 15000000, // 15 млн THB
    area: 450,
    location: 'Пхукет, Таиланд',
  },
  {
    id: 2,
    name: 'Современная квартира в центре Бангкока',
    ref: 'https://www.example.com/property/2',
    price: 8500000, // 8.5 млн THB
    area: 120,
    location: 'Бангкок, Таиланд',
  },
  {
    id: 3,
    name: 'Апартаменты у моря в Паттайе',
    ref: 'https://www.example.com/property/3',
    price: 6500000, // 6.5 млн THB
    area: 85,
    location: 'Паттайя, Таиланд',
  },
  {
    id: 4,
    name: 'Традиционный тайский дом в Чиангмае',
    ref: 'https://www.example.com/property/4',
    price: 4500000, // 4.5 млн THB
    area: 200,
    location: 'Чиангмай, Таиланд',
  },
  {
    id: 5,
    name: 'Вилла на Самуи с приватным бассейном',
    ref: 'https://www.example.com/property/5',
    price: 22000000, // 22 млн THB
    area: 600,
    location: 'Самуи, Таиланд',
   },
  {
    id: 6,
    name: 'Пентхаус с панорамным видом в Бангкоке',
    ref: 'https://www.example.com/property/6',
    price: 35000000, // 35 млн THB
    area: 300,
    location: 'Бангкок, Таиланд',
  },
  {
    id: 7,
    name: 'Бунгало на пляже Краби',
    ref: 'https://www.example.com/property/7',
    price: 3200000, // 3.2 млн THB
    area: 80,
    location: 'Краби, Таиланд',
  },
  {
    id: 8,
    name: 'Инвестиционная квартира в Хуахине',
    ref: 'https://www.example.com/property/8',
    price: 5500000, // 5.5 млн THB
    area: 70,
    location: 'Хуахин, Таиланд',
  },
  {
    id: 9,
    name: 'Вилла для отдыха на Пангане',
    ref: 'https://www.example.com/property/9',
    price: 18000000, // 18 млн THB
    area: 400,
    location: 'Панган, Таиланд',
  },
  {
    id: 10,
    name: 'Гостевой дом в Пхи-Пхи',
    ref: 'https://www.example.com/property/10',
    price: 12000000, // 12 млн THB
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
