'use client';

import { useState } from 'react';

interface AddressSelectorProps {
  value: string;
  onChange: (address: string) => void;
  className?: string;
}

// Районы Москвы для доставки
const MOSCOW_DISTRICTS = [
  'ЦАО (Центральный административный округ)',
  'САО (Северный административный округ)', 
  'СВАО (Северо-Восточный административный округ)',
  'ВАО (Восточный административный округ)',
  'ЮВАО (Юго-Восточный административный округ)',
  'ЮАО (Южный административный округ)',
  'ЮЗАО (Юго-Западный административный округ)',
  'ЗАО (Западный административный округ)',
  'СЗАО (Северо-Западный административный округ)',
  'Зеленоград (ЗелАО)'
];

const DELIVERY_AREAS = {
  'ЦАО (Центральный административный округ)': [
    'Арбат', 'Басманный', 'Замоскворечье', 'Красносельский', 'Мещанский',
    'Пресненский', 'Таганский', 'Тверской', 'Хамовники', 'Якиманка'
  ],
  'САО (Северный административный округ)': [
    'Аэропорт', 'Беговой', 'Бескудниковский', 'Войковский', 'Головинский',
    'Дегунино Восточное', 'Дегунино Западное', 'Дмитровский', 'Коптево',
    'Левобережный', 'Молжаниновский', 'Савёловский', 'Сокол', 'Тимирязевский',
    'Ховрино', 'Хорошёвский'
  ],
  'СВАО (Северо-Восточный административный округ)': [
    'Алексеевский', 'Алтуфьевский', 'Бабушкинский', 'Бибирево', 'Бутырский',
    'Лианозово', 'Лосиноостровский', 'Марфино', 'Марьина роща', 'Останкинский',
    'Отрадное', 'Ростокино', 'Свиблово', 'Северное Медведково', 'Северный',
    'Южное Медведково', 'Ярославский'
  ],
  'ВАО (Восточный административный округ)': [
    'Богородское', 'Вешняки', 'Гольяново', 'Ивановское', 'Измайлово',
    'Косино-Ухтомский', 'Новогиреево', 'Новокосино', 'Перово', 'Преображенское',
    'Соколиная гора', 'Сокольники'
  ],
  'ЮВАО (Юго-Восточный административный округ)': [
    'Выхино-Жулебино', 'Капотня', 'Кузьминки', 'Лефортово', 'Люблино',
    'Марьино', 'Некрасовка', 'Нижегородский', 'Печатники', 'Рязанский',
    'Текстильщики', 'Южнопортовый'
  ],
  'ЮАО (Южный административный округ)': [
    'Бирюлёво Восточное', 'Бирюлёво Западное', 'Братеево', 'Даниловский',
    'Донской', 'Зябликово', 'Москворечье-Сабурово', 'Нагатино-Садовники',
    'Нагатинский затон', 'Нагорный', 'Орехово-Борисово Северное',
    'Орехово-Борисово Южное', 'Царицыно', 'Чертаново Северное',
    'Чертаново Центральное', 'Чертаново Южное'
  ],
  'ЮЗАО (Юго-Западный административный округ)': [
    'Академический', 'Бутово Северное', 'Бутово Южное', 'Гагаринский',
    'Зюзино', 'Коньково', 'Котловка', 'Ломоносовский', 'Обручевский',
    'Тёплый Стан', 'Черёмушки', 'Ясенево'
  ],
  'ЗАО (Западный административный округ)': [
    'Внуково', 'Дорогомилово', 'Крылатское', 'Кунцево', 'Можайский',
    'Ново-Переделкино', 'Очаково-Матвеевское', 'Проспект Вернадского',
    'Раменки', 'Солнцево', 'Тропарёво-Никулино', 'Филёвский парк',
    'Фили-Давыдково'
  ],
  'СЗАО (Северо-Западный административный округ)': [
    'Куркино', 'Митино', 'Покровское-Стрешнево', 'Строгино', 'Северное Тушино',
    'Южное Тушино', 'Хорошёво-Мнёвники', 'Щукино'
  ],
  'Зеленоград (ЗелАО)': [
    'Крюково', 'Матушкино', 'Савёлки', 'Силино', 'Старое Крюково'
  ]
};

export default function AddressSelector({ value, onChange, className = '' }: AddressSelectorProps) {
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [street, setStreet] = useState('');
  const [building, setBuilding] = useState('');

  const handleDistrictChange = (district: string) => {
    setSelectedDistrict(district);
    setSelectedArea('');
    updateAddress(district, '', street, building);
  };

  const handleAreaChange = (area: string) => {
    setSelectedArea(area);
    updateAddress(selectedDistrict, area, street, building);
  };

  const handleStreetChange = (streetValue: string) => {
    setStreet(streetValue);
    updateAddress(selectedDistrict, selectedArea, streetValue, building);
  };

  const handleBuildingChange = (buildingValue: string) => {
    setBuilding(buildingValue);
    updateAddress(selectedDistrict, selectedArea, street, buildingValue);
  };

  const updateAddress = (district: string, area: string, streetValue: string, buildingValue: string) => {
    let fullAddress = 'г. Москва';
    if (district) fullAddress += `, ${district}`;
    if (area) fullAddress += `, р-н ${area}`;
    if (streetValue) fullAddress += `, ${streetValue}`;
    if (buildingValue) fullAddress += `, д. ${buildingValue}`;
    
    onChange(fullAddress);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-1 block">
          Округ Москвы *
        </label>
        <select
          value={selectedDistrict}
          onChange={(e) => handleDistrictChange(e.target.value)}
          className="w-full px-3 md:px-4 py-2 rounded-lg border border-warm-beige focus:border-rose-gold focus:ring-1 focus:ring-rose-gold transition-all duration-200"
          required
        >
          <option value="">Выберите округ</option>
          {MOSCOW_DISTRICTS.map((district) => (
            <option key={district} value={district}>
              {district}
            </option>
          ))}
        </select>
      </div>

      {selectedDistrict && (
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-1 block">
            Район *
          </label>
          <select
            value={selectedArea}
            onChange={(e) => handleAreaChange(e.target.value)}
            className="w-full px-3 md:px-4 py-2 rounded-lg border border-warm-beige focus:border-rose-gold focus:ring-1 focus:ring-rose-gold transition-all duration-200"
            required
          >
            <option value="">Выберите район</option>
            {DELIVERY_AREAS[selectedDistrict as keyof typeof DELIVERY_AREAS]?.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      )}

      {selectedArea && (
        <>
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1 block">
              Улица *
            </label>
            <input
              type="text"
              value={street}
              onChange={(e) => handleStreetChange(e.target.value)}
              className="w-full px-3 md:px-4 py-2 rounded-lg border border-warm-beige focus:border-rose-gold focus:ring-1 focus:ring-rose-gold transition-all duration-200"
              placeholder="Название улицы"
              required
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1 block">
              Дом, квартира *
            </label>
            <input
              type="text"
              value={building}
              onChange={(e) => handleBuildingChange(e.target.value)}
              className="w-full px-3 md:px-4 py-2 rounded-lg border border-warm-beige focus:border-rose-gold focus:ring-1 focus:ring-rose-gold transition-all duration-200"
              placeholder="Дом, корпус, квартира"
              required
            />
          </div>
        </>
      )}

      <div className="p-3 bg-soft-pink rounded-lg">
        <p className="text-sm text-gray-600">
          <strong>Выбранный адрес:</strong><br />
          {value || 'Адрес не выбран'}
        </p>
      </div>
    </div>
  );
}
