import { ReloadOutlined } from '@ant-design/icons';
import { Breadcrumb, Button, Layout, Menu, Space, Table } from 'antd';
import { useEffect, useState } from 'react';
import './App.css';
const { Content, Footer, Header } = Layout;

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const items = [
    {
      key: 1,
      label: `nav 1`,
    },
    {
      key: 2,
      label: `nav 2`,
    },
  ];
  const fetchConversionHistory = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/currency/conversion-history');
      const result = await response.json();
      if (!response.ok) {
        console.error('API Error:', result?.message || 'Failed to fetch data');
        return;
      }
      console.log({ result });
      setData(result?.data);
    } catch (error) {
      console.error('Failed to fetch conversion history:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConversionHistory().catch(console.error);
  }, []);

  const columns = [
    {
      dataIndex: 'from_currency',
      key: 'from_currency',
      title: 'Base currency',
    },
    {
      dataIndex: 'to_currency',
      key: 'to_currency',
      title: 'New currency',
    },
    {
      dataIndex: 'original_amount',
      key: 'original_amount',
      render: value => value?.toFixed(2),
      title: 'Original Amount',
    },
    {
      dataIndex: 'converted_amount',
      key: 'converted_amount',
      render: value => value?.toFixed(2),
      title: 'Converted Amount',
    },
    {
      dataIndex: 'rate',
      key: 'rate',
      render: value => value?.toFixed(6),
      title: 'Rate',
    },
    {
      dataIndex: 'created_at',
      key: 'created_at',
      render: value =>
        new Date(value).toLocaleString('en-GB', {
          day: '2-digit',
          hour: '2-digit',
          hour12: true,
          minute: '2-digit',
          month: 'short',
          year: 'numeric',
        }),

      title: 'Date',
    },
  ];
  return (
    <Layout className='h-screen'>
      <Header className={'items-center flex'}>
        <div className='demo-logo'>
          <p className={'text-white font-bold text-xl'}>Currency App</p>
        </div>
        <Menu
          defaultSelectedKeys={['2']}
          items={items}
          mode='horizontal'
          style={{ flex: 1, minWidth: 0 }}
          theme='dark'
        />
      </Header>
      <Content className='px-12 flex-1 flex flex-col'>
        <Breadcrumb
          items={[{ title: 'Home' }, { title: 'Currency Conversion History' }]}
          style={{ margin: '16px 0' }}
        />
        <div className='flex-1 bg-white rounded-lg p-6'>
          <Space orientation='vertical' size='large' style={{ width: '100%' }}>
            <Button
              icon={<ReloadOutlined />}
              loading={loading}
              onClick={fetchConversionHistory}
              type='primary'
            >
              Refresh
            </Button>
            <Table
              columns={columns}
              dataSource={data}
              loading={loading}
              pagination={{ pageSize: 10 }}
              rowKey='id'
            />
          </Space>
        </div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        Ant Design ©{new Date().getFullYear()} Created by Ant UED
      </Footer>
    </Layout>
  );
};
export default App;
