import { NextRequest, NextResponse } from 'next/server';

interface OrderItem {
  id: number;
  name: string;
  quantity: number;
  price: number;
  subtotal: number;
  custom?: boolean;
  customDescription?: string;
  customPhoto?: string;
}

interface CustomerDetails {
  phone: string;
  email: string;
  address: string;
}

interface OrderData {
  items: OrderItem[];
  customer: CustomerDetails;
  subtotal: number;
  tax: number;
  total: number;
  timestamp: string;
  orderNumber: string;
}

// Токены хранятся в переменных окружения на сервере
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

// Проверка наличия обязательных переменных окружения
if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
  console.error('Missing required environment variables: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID');
}

function generateOrderNumber(): string {
  return 'ORD-' + Date.now().toString(36).toUpperCase();
}

function validateOrderData(data: any): data is Omit<OrderData, 'orderNumber' | 'timestamp'> {
  if (!data || typeof data !== 'object') return false;
  
  // Проверка структуры заказа
  if (!Array.isArray(data.items) || data.items.length === 0) return false;
  
  // Проверка данных клиента
  const { customer } = data;
  if (!customer || !customer.phone || !customer.email || !customer.address) return false;
  
  // Улучшенная валидация телефона (более гибкая)
  const phoneRegex = /^\+7\s*[0-9\s\-\(\)]+$/;
  if (!phoneRegex.test(customer.phone)) return false;
  
  // Проверка email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(customer.email)) return false;
  
  // Проверка адреса (должен содержать Москву)
  if (!customer.address.includes('г. Москва')) return false;
  
  // Проверка товаров
  for (const item of data.items) {
    // Для кастомных тортов цена может быть 0 (рассчитывается индивидуально)
    if (item.custom) {
      if (!item.name || !item.quantity || item.quantity <= 0) {
        return false;
      }
    } else {
      // Для обычных товаров проверяем полную цену
      if (!item.name || !item.quantity || !item.price || item.quantity <= 0 || item.price <= 0) {
        return false;
      }
    }
  }
  
  return true;
}

function formatOrderMessage(orderData: OrderData): string {
  let message = `🎂 <b>Новый заказ - HasCake</b>\n\n`;
  message += `📋 Заказ #${orderData.orderNumber}\n`;
  message += `📅 ${new Date(orderData.timestamp).toLocaleString('ru-RU', {
    timeZone: 'Europe/Moscow'
  })}\n\n`;

  message += `👤 <b>Данные клиента:</b>\n`;
  message += `📞 Телефон: ${orderData.customer.phone}\n`;
  message += `📧 Email: ${orderData.customer.email}\n`;
  message += `📍 Адрес: ${orderData.customer.address}\n\n`;

  message += `🛍️ <b>Товары:</b>\n`;
  orderData.items.forEach((item, index) => {
    message += `${index + 1}. <b>${item.name}</b>\n`;
    if (item.custom && item.customDescription) {
      message += `   📝 <i>${item.customDescription}</i>\n`;
    }
    message += `   • Количество: ${item.quantity} × ${item.price.toFixed(2)} ₽\n`;
    message += `   • Сумма: ${item.subtotal.toFixed(2)} ₽\n\n`;
  });

  message += `💰 <b>Итого заказа:</b>\n`;
  message += `Стоимость товаров: ${orderData.subtotal.toFixed(2)} ₽\n`;
  message += `Налог (8%): ${orderData.tax.toFixed(2)} ₽\n`;
  message += `<b>К оплате: ${orderData.total.toFixed(2)} ₽</b>\n\n`;
  
  message += `⏰ Заказ требует подтверждения!\n`;
  message += `📞 Свяжитесь с клиентом для уточнения деталей.`;

  return message;
}

async function sendToTelegram(message: string): Promise<boolean> {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    throw new Error('Telegram configuration not found');
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'HTML'
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Telegram API error:', response.status, errorData);
      throw new Error(`Telegram API error: ${response.status}`);
    }

    const data = await response.json();
    return data.ok;
  } catch (error) {
    console.error('Failed to send message to Telegram:', error);
    throw error;
  }
}

// Обработчик POST запросов
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Валидация данных
    if (!validateOrderData(body)) {
      console.error('Invalid order data:', body);
      return NextResponse.json(
        { error: 'Invalid order data' },
        { status: 400 }
      );
    }

    // Создание полного объекта заказа
    const orderData: OrderData = {
      ...body,
      orderNumber: generateOrderNumber(),
      timestamp: new Date().toISOString()
    };

    // Отправка в Telegram
    const message = formatOrderMessage(orderData);
    await sendToTelegram(message);

    // Возврат успешного ответа
    return NextResponse.json({
      success: true,
      orderNumber: orderData.orderNumber,
      message: 'Заказ успешно размещен'
    });

  } catch (error) {
    console.error('Order processing error:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to process order',
        message: 'Не удалось обработать заказ. Попробуйте позже.'
      },
      { status: 500 }
    );
  }
}

// Обработчик для других методов
export async function GET() {
  return NextResponse.json(
    { message: 'Order API endpoint' },
    { status: 200 }
  );
}
