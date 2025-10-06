'use client';

import { useState, useEffect } from 'react';

interface PhoneInputProps {
  value: string;
  onChange: (phone: string) => void;
  className?: string;
}

export default function PhoneInput({ value, onChange, className = '' }: PhoneInputProps) {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    setDisplayValue(value);
  }, [value]);

  const formatPhoneNumber = (phone: string) => {
    // Удаляем все символы кроме цифр
    const numbers = phone.replace(/\D/g, '');
    
    // Если номер начинается с 8, заменяем на 7
    let formattedNumbers = numbers;
    if (numbers.startsWith('8')) {
      formattedNumbers = '7' + numbers.slice(1);
    }
    
    // Если номер начинается не с 7, добавляем 7
    if (!formattedNumbers.startsWith('7') && formattedNumbers.length > 0) {
      formattedNumbers = '7' + formattedNumbers;
    }
    
    // Ограничиваем до 11 цифр (7 + 10 цифр номера)
    formattedNumbers = formattedNumbers.slice(0, 11);
    
    // Форматируем в нужный вид: +7 901 635-26-56
    if (formattedNumbers.length >= 1) {
      let formatted = '+7';
      
      if (formattedNumbers.length > 1) {
        formatted += ' ' + formattedNumbers.slice(1, 4);
      }
      
      if (formattedNumbers.length > 4) {
        formatted += ' ' + formattedNumbers.slice(4, 7);
      }
      
      if (formattedNumbers.length > 7) {
        formatted += '-' + formattedNumbers.slice(7, 9);
      }
      
      if (formattedNumbers.length > 9) {
        formatted += '-' + formattedNumbers.slice(9, 11);
      }
      
      return formatted;
    }
    
    return '';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    
    // Если поле пустое, оставляем пустым
    if (inputValue === '') {
      setDisplayValue('');
      onChange('');
      return;
    }
    
    const formatted = formatPhoneNumber(inputValue);
    
    setDisplayValue(formatted);
    onChange(formatted);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Разрешаем backspace, delete, tab, escape, enter, стрелки, ctrl+a, ctrl+c, ctrl+v
    const allowedKeys = [
      'Backspace', 'Delete', 'Tab', 'Escape', 'Enter',
      'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
      'Home', 'End'
    ];
    
    const isCtrlCmd = e.ctrlKey || e.metaKey;
    const isAllowedKey = allowedKeys.includes(e.key);
    const isNumber = /^\d$/.test(e.key);
    const isAllowedCtrlKey = isCtrlCmd && ['a', 'c', 'v', 'x', 'z'].includes(e.key.toLowerCase());
    
    if (!isAllowedKey && !isNumber && !isAllowedCtrlKey) {
      e.preventDefault();
    }
  };

  return (
    <div>
      <label htmlFor="phone" className="text-sm font-semibold text-gray-700 mb-1 block">
        Номер телефона *
      </label>
      <input
        type="tel"
        id="phone"
        value={displayValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className={`w-full px-3 md:px-4 py-2 rounded-lg border border-warm-beige focus:border-rose-gold focus:ring-1 focus:ring-rose-gold transition-all duration-200 ${className}`}
        placeholder="+7 900 000-00-00"
        required
      />
      <p className="text-xs text-gray-500 mt-1">
        Формат: +7 900 000-00-00
      </p>
    </div>
  );
}
