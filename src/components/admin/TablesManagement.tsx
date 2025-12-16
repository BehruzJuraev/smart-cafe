import { useState } from 'react';
import { Table } from '../../types';
import { TableService } from '../../services/tableService';
import './TablesManagement.css';

function TablesManagement() {
  const [tables, setTables] = useState<Table[]>(TableService.getTables());
  const [showAddTable, setShowAddTable] = useState(false);
  const [editingTable, setEditingTable] = useState<Table | null>(null);
  const [tableNumber, setTableNumber] = useState('');
  const [tableQrCode, setTableQrCode] = useState('');

  const handleAddTable = () => {
    if (tableNumber.trim() && tableQrCode.trim()) {
      const number = parseInt(tableNumber);
      if (!isNaN(number) && number > 0) {
        TableService.addTable({
          number: number,
          qrCode: tableQrCode.trim(),
        });
        setTables(TableService.getTables());
        setTableNumber('');
        setTableQrCode('');
        setShowAddTable(false);
      } else {
        alert('Введите корректный номер стола');
      }
    } else {
      alert('Заполните все поля');
    }
  };

  const handleEditTable = (table: Table) => {
    setEditingTable(table);
    setTableNumber(table.number.toString());
    setTableQrCode(table.qrCode);
    setShowAddTable(true);
  };

  const handleUpdateTable = () => {
    if (editingTable && tableNumber.trim() && tableQrCode.trim()) {
      const number = parseInt(tableNumber);
      if (!isNaN(number) && number > 0) {
        TableService.updateTable(editingTable.id, {
          number: number,
          qrCode: tableQrCode.trim(),
        });
        setTables(TableService.getTables());
        handleCloseModal();
      } else {
        alert('Введите корректный номер стола');
      }
    } else {
      alert('Заполните все поля');
    }
  };

  const handleDeleteTable = (id: number) => {
    const table = tables.find(t => t.id === id);
    if (window.confirm(`Вы уверены, что хотите удалить стол №${table?.number}?`)) {
      TableService.deleteTable(id);
      setTables(TableService.getTables());
    }
  };

  const handleCloseModal = () => {
    setShowAddTable(false);
    setEditingTable(null);
    setTableNumber('');
    setTableQrCode('');
  };

  return (
    <div className="tables-management">
      <div className="management-header">
        <h2>Управление столами</h2>
        <button className="add-btn" onClick={() => setShowAddTable(true)}>
          + Добавить стол
        </button>
      </div>

      {showAddTable && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{editingTable ? 'Редактировать стол' : 'Добавить стол'}</h3>
            <input
              type="number"
              placeholder="Номер стола *"
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              className="modal-input"
              min="1"
            />
            <input
              type="text"
              placeholder="QR-код (например: table-1-qr) *"
              value={tableQrCode}
              onChange={(e) => setTableQrCode(e.target.value)}
              className="modal-input"
            />
            <div className="modal-actions">
              <button 
                onClick={editingTable ? handleUpdateTable : handleAddTable} 
                className="save-btn"
              >
                {editingTable ? 'Сохранить изменения' : 'Добавить'}
              </button>
              <button onClick={handleCloseModal} className="cancel-btn">Отмена</button>
            </div>
          </div>
        </div>
      )}

      <div className="tables-grid">
        {tables.map(table => (
          <div key={table.id} className="table-card">
            <div className="table-number">
              Стол №{table.number}
            </div>
            <div className="table-qr">
              <div className="qr-code-placeholder">
                QR-код
              </div>
              <p className="qr-code-value">{table.qrCode}</p>
            </div>
            <div className="table-actions">
              <button className="edit-btn" onClick={() => handleEditTable(table)}>Редактировать</button>
              <button className="delete-btn" onClick={() => handleDeleteTable(table.id)}>Удалить</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TablesManagement;

