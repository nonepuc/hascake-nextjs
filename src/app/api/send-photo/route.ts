import { NextRequest, NextResponse } from 'next/server';

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN!;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID!;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const photo = formData.get('photo') as File;
    const caption = formData.get('caption') as string;

    if (!photo) {
      return NextResponse.json({ error: 'Фото не найдено' }, { status: 400 });
    }

    const telegramApiUrl = `https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`;

    const sendFormData = new FormData();
    sendFormData.append('chat_id', CHAT_ID);
    sendFormData.append('photo', photo);
    if (caption) {
      sendFormData.append('caption', caption);
    }

    const response = await fetch(telegramApiUrl, {
      method: 'POST',
      body: sendFormData,
    });

    const result = await response.json();

    if (!response.ok) {
      console.error('Telegram API error:', result);
      throw new Error('Ошибка отправки фото в Telegram');
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error sending photo:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
