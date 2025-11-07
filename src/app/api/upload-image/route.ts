// src/app/api/upload-image/route.ts (ИСПРАВЛЕННАЯ ВЕРСИЯ с созданием директории)
import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir, unlink } from 'fs/promises';
import path from 'path';

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'images');

// Проверяет что файл является изображением
function isValidImage(file: File): boolean {
  const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  return validTypes.includes(file.type);
}

// Генерирует уникальное имя файла
function generateUniqueFilename(originalName: string): string {
  const ext = path.extname(originalName) || '.jpg';
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `cake-${timestamp}-${random}${ext}`;
}

// Загружает изображение
async function uploadImage(formData: FormData): Promise<{ success: boolean; filename?: string; error?: string }> {
  try {
    const file = formData.get('photo') as File;
    
    if (!file) {
      return { success: false, error: 'Файл не найден' };
    }

    if (!isValidImage(file)) {
      console.error('❌ Неподдерживаемый тип файла:', file.type);
      return { success: false, error: 'Неподдерживаемый формат файла. Разрешены: JPG, PNG, GIF, WEBP' };
    }

    // Ограничение размера файла (5MB)
    if (file.size > 5 * 1024 * 1024) {
      return { success: false, error: 'Файл слишком большой. Максимальный размер: 5MB' };
    }

    // ✅ ОБЯЗАТЕЛЬНО: Создаем директорию если не существует
    await mkdir(UPLOAD_DIR, { recursive: true });

    const filename = generateUniqueFilename(file.name);
    const filepath = path.join(UPLOAD_DIR, filename);

    // Конвертируем файл в Uint8Array и сохраняем
    const bytes = await file.arrayBuffer();
    const uint8 = new Uint8Array(bytes);
    await writeFile(filepath, uint8);
    return { success: true, filename };

  } catch (error: any) {
    console.error('❌ Ошибка загрузки фото:', error.message);
    return { success: false, error: 'Ошибка при загрузке файла' };
  }
}

// Удаляет изображение
async function deleteImage(filename: string): Promise<boolean> {
  try {
    const filepath = path.join(UPLOAD_DIR, filename);
    await unlink(filepath);
    return true;
  } catch (error) {
    console.error('❌ Ошибка удаления фото:', error);
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log('📤 Начинаем загрузку фото на сайт...');
    
    const formData = await request.formData();
    const result = await uploadImage(formData);
    
    if (!result.success) {
      console.error('❌ Загрузка не удалась:', result.error);
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      filename: result.filename,
      url: `/images/${result.filename}`
    });

  } catch (error: any) {
    console.error('❌ Ошибка сервера:', error.message);
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}

// Эндпоинт для удаления изображений
export async function DELETE(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const filename = url.searchParams.get('filename');
    
    if (!filename) {
      return NextResponse.json({ error: 'Укажите имя файла' }, { status: 400 });
    }

    const success = await deleteImage(filename);
    
    if (success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json({ error: 'Ошибка удаления файла' }, { status: 500 });
    }

  } catch (error: any) {
    console.error('❌ Ошибка сервера:', error);
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}
