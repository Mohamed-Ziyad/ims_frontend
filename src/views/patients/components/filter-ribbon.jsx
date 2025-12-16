import React, { memo, useCallback } from 'react';
import { FiSearch, FiActivity, FiHome } from 'react-icons/fi';
import './filter-ribbon.css';
import { useUserStore } from '../../dashboard/store/useUserStore';
const stages = [
  { value: 'all', label: 'All stages' },
  { value: 'reception', label: 'Reception' },
  { value: 'consult', label: 'Consult' },
  { value: 'imaging', label: 'Imaging' },
  { value: 'billing', label: 'Billing' },
  { value: 'completed', label: 'Completed' },
];

const rooms = [
  { value: 'all', label: 'All rooms' },
  { value: 'consult_1', label: 'Consult Room 1' },
  { value: 'consult_2', label: 'Consult Room 2' },
  { value: 'imaging_3', label: 'Imaging Room 3' },
  { value: 'imaging_4', label: 'Imaging Room 4' },
];

const FilterRibbon = () => {
  const { search, stage, room, setRoom, setStage, setSearch, user } = useUserStore();
  const onSearch = useCallback((text) => setSearch(text), []);
  const onStage = useCallback((item) => setStage(item), []);
  const onRoom = useCallback((item) => setRoom(item), []);
  return (
    <div className="ims-filter-ribbon">
      {/* Search */}
      <div className="ims-table-search">
        <FiSearch className="ims-table-search-icon" />
        <input
          type="text"
          placeholder="Search by name…"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="ims-table-search-input"
        />
      </div>
      {user?.role !== 'DOCTOR' && (
        <>
          <div className="ims-table-filter">
            <FiActivity className="ims-table-filter-icon" />
            <select
              className="ims-table-filter-select"
              value={stage}
              onChange={(e) => onStage(e.target.value)}
            >
              {stages.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Room Filter */}
          <div className="ims-table-filter">
            <FiHome className="ims-table-filter-icon" />
            <select
              className="ims-table-filter-select"
              value={room}
              onChange={(e) => onRoom(e.target.value)}
            >
              {rooms.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </>
      )}
      {/* Stage Filter */}
    </div>
  );
};

export default memo(FilterRibbon);
