import React from 'react';
import {
  AppstoreOutlined,
  ContainerOutlined,
  DesktopOutlined,
  MailOutlined,
  PieChartOutlined,
} from '@ant-design/icons';
import { Menu } from 'antd';

const item1 = ['Stacks', 'Groups', 'Teachers', 'Students', 'Rooms'];

const items = [
  { key: '1', icon: <PieChartOutlined />, label: item1[0] },
  { key: '2', icon: <DesktopOutlined />, label: item1[1] },
  { key: '3', icon: <ContainerOutlined />, label: item1[2] },
  { key: '4', icon: <MailOutlined />, label: item1[3] },
  { key: '5', icon: <AppstoreOutlined />, label: item1[4] },
];

const SiteBar: React.FC = () => {
  return (
    <Menu
      style={{ width: '22%', height: '100vh' }}
      defaultSelectedKeys={['1']}
      mode="inline"
      theme="dark"
      inlineCollapsed={false}
      items={items}
    />
  );
};

export default SiteBar;