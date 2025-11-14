import React, { useState } from 'react';
import { Collapse } from 'antd';
import { FilterOutlined, CloseOutlined } from '@ant-design/icons';

const { Panel } = Collapse;

const FilterSidebar = () => {
  const [activeKeys, setActiveKeys] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const customExpandIcon = (panelProps) => {
    return panelProps.isActive ? (
      <span style={{ fontSize: '30px', fontWeight: '200' }}>−</span> 
    ) : (
      <span style={{ fontSize: '30px', fontWeight: '200' }}>+</span>
    );
  };

  const handleCollapseChange = (keys) => {
    setActiveKeys(keys);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      {/* Toggle button */}
      <button
        className={`toggle-sidebar-btn ${isSidebarOpen ? 'show' : ''}`}
        onClick={toggleSidebar}
        style={{
          position: 'relative',
          top: '30px',
          left: '10px',
          zIndex: 110000000,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: '24px',
          marginTop: 20,
        }}
      >
        {isSidebarOpen ? <CloseOutlined /> : <FilterOutlined />}
      </button>

      <div className={`filter-sidebar ${isSidebarOpen ? 'show' : ''}`}>
        <h3>Filter By</h3>
        <Collapse
          expandIcon={customExpandIcon}
          activeKey={activeKeys}
          onChange={handleCollapseChange}
          ghost
        >
          <Panel header="Category" key="1">
            <ul>
              <li>All</li>
              <li>2021 - 2024 Models</li>
              <li>2017 - 2020 Models</li>
              <li>2013 - 2016 Models</li>
              <li>2006 - 2012 Legacy Models</li>
              <li>HuntVe Gear</li>
            </ul>
          </Panel>
          <Panel header="Price" key="2">
            <p>Price filter content goes here...</p>
          </Panel>
          <Panel header="Color" key="3">
            <p>Color filter content goes here...</p>
          </Panel>
          <Panel header="Axle Location" key="4">
            <p>Axle Location filter content goes here...</p>
          </Panel>
          <Panel header="Buy More & Save" key="5">
            <p>Buy More & Save content goes here...</p>
          </Panel>
          <Panel header="Model" key="6">
            <p>Model filter content goes here...</p>
          </Panel>
          <Panel header="Single or Pair?" key="7">
            <p>Single or Pair filter content goes here...</p>
          </Panel>
        </Collapse>
      </div>
    </>
  );
};

export default FilterSidebar;
