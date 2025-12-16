import { useState } from 'react';
import { TableService } from '../services/tableService';
import './QRGenerator.css';

function QRGenerator() {
  const tables = TableService.getTables();
  const [selectedTable, setSelectedTable] = useState<number>(1);
  const [baseUrl, setBaseUrl] = useState<string>('http://localhost:3000');

  const selectedTableData = tables.find(t => t.id === selectedTable);
  const qrUrl = `${baseUrl}/?table=${selectedTable}`;
  const telegramQrUrl = `https://t.me/your_bot_username/app?table=${selectedTable}`;

  // Используем онлайн сервис для генерации QR-кода
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrUrl)}`;
  const telegramQrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(telegramQrUrl)}`;

  return (
    <div className="qr-generator">
      <header className="qr-header">
        <h1>Генератор QR-кодов</h1>
        <p>Создайте QR-коды для ваших столов</p>
      </header>

      <div className="qr-controls">
        <div className="control-group">
          <label>Выберите стол:</label>
          <select 
            value={selectedTable} 
            onChange={(e) => setSelectedTable(Number(e.target.value))}
            className="table-select"
          >
            {tables.map(table => (
              <option key={table.id} value={table.id}>
                Стол №{table.number}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label>Базовый URL:</label>
          <input
            type="text"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            className="url-input"
            placeholder="http://localhost:3000"
          />
          <small>Для локального тестирования: http://localhost:3000</small>
          <small>Для продакшена: https://your-domain.com</small>
        </div>
      </div>

      <div className="qr-cards">
        <div className="qr-card">
          <h3>QR-код для браузера (локальное тестирование)</h3>
          <p className="qr-info">Стол №{selectedTableData?.number}</p>
          <div className="qr-image-container">
            <img src={qrCodeUrl} alt="QR Code" className="qr-image" />
          </div>
          <div className="qr-url">
            <strong>URL:</strong>
            <code>{qrUrl}</code>
            <button 
              className="copy-btn"
              onClick={() => navigator.clipboard.writeText(qrUrl)}
            >
              Копировать
            </button>
          </div>
          <p className="qr-instruction">
            📱 Отсканируйте этот QR-код камерой телефона или откройте URL напрямую в браузере
          </p>
        </div>

        <div className="qr-card">
          <h3>QR-код для Telegram Mini App</h3>
          <p className="qr-info">Стол №{selectedTableData?.number}</p>
          <div className="qr-image-container">
            <img src={telegramQrCodeUrl} alt="Telegram QR Code" className="qr-image" />
          </div>
          <div className="qr-url">
            <strong>URL:</strong>
            <code>{telegramQrUrl}</code>
            <button 
              className="copy-btn"
              onClick={() => navigator.clipboard.writeText(telegramQrUrl)}
            >
              Копировать
            </button>
          </div>
          <p className="qr-instruction">
            ⚠️ Для работы Telegram Mini App нужно:
            <br />1. Создать бота через @BotFather
            <br />2. Создать Mini App через /newapp
            <br />3. Заменить "your_bot_username" на имя вашего бота
          </p>
        </div>
      </div>

      <div className="qr-instructions">
        <h3>📋 Инструкция по использованию:</h3>
        <ol>
          <li><strong>Для локального тестирования:</strong>
            <ul>
              <li>Используйте первый QR-код (для браузера)</li>
              <li>Откройте URL напрямую: <code>{qrUrl}</code></li>
              <li>Или отсканируйте QR-код с телефона (если телефон и компьютер в одной сети)</li>
            </ul>
          </li>
          <li><strong>Для презентации:</strong>
            <ul>
              <li>Распечатайте QR-коды и разместите на столах</li>
              <li>Для демонстрации можно открыть URL напрямую в браузере</li>
            </ul>
          </li>
          <li><strong>Для продакшена:</strong>
            <ul>
              <li>Измените базовый URL на ваш домен</li>
              <li>Настройте Telegram Mini App через @BotFather</li>
              <li>Используйте второй QR-код (Telegram Mini App)</li>
            </ul>
          </li>
        </ol>
      </div>
    </div>
  );
}

export default QRGenerator;

