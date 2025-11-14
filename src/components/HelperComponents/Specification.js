import React from "react";
import { Tabs } from "antd";

const Specification = ({items}) => {
  return (
      <Tabs
        items={items}
        defaultActiveKey="1"
        tabBarStyle={{
          fontWeight: "bold",
          color: "#333",
        }}
      />
  );
};

export default Specification;
