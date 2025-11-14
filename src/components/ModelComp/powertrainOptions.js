import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Radio, Typography, Space, Tooltip } from 'antd';
import { InfoCircleOutlined } from '@ant-design/icons';

const { Text } = Typography;

const powertrainOptions = [
    {
        id: '1',
        title: 'Standard Electric Flooded Lead Acid',
        imgSrc: 'https://storage.googleapis.com/a1aa/image/jGUB8rkgyTJHJRRfA3Fwl608WW8E75cQFIamTmfZSDrqY70TA.jpg',
        description: '',
        highlight: false,
    },
    {
        id: '2',
        title: 'Gas',
        imgSrc: 'https://storage.googleapis.com/a1aa/image/Y0b1l0yY0y68D1XeRS9Uuo8su8Y0ftEQ4zDrRsG3tTfSx2pnA.jpg',
        description: '',
        highlight: false,
    },
    {
        id: '3',
        title: 'High Performance Electric Flooded Lead Acid',
        imgSrc: 'https://storage.googleapis.com/a1aa/image/IpXpyKyP42L6HVeETrfhtt3dDhtLt1rWu4fMBJYfa07uitTPB.jpg',
        description: '* Includes Digital Display + Bluetooth Music System',
        highlight: true,
    },
];

const Powertrain = ({setModel}) => {
    const [selectedOption, setSelectedOption] = useState(null);

    const handleSelect = (e) => {
        setSelectedOption(e.target.value);
    };

    useEffect(() => {
        setSelectedOption(null);
    }, [])

    return (
        <Radio.Group
            onChange={handleSelect}
            value={selectedOption}
            className="powertrain-radio-group"
        >
            <Row gutter={[16, 16]}>
                {powertrainOptions.map((option) => (
                    <Col span={24} key={option.id}>
                        <Card
                            hoverable
                            className={`powertrain-card ${selectedOption === option.id ? 'powertrain-card-selected' : ''
                                }`}
                        >
                            <Radio value={option.id} className="powertrain-radio" onClick={setModel}/>
                            <img
                                src={option.imgSrc}
                                alt={option.title}
                                className="powertrain-image"
                            />
                            <Space direction="vertical" className="powertrain-content">
                                <Text strong className="powertrain-title-text">
                                    {option.title}
                                </Text>
                                {option.description && (
                                    <Text
                                        type="secondary"
                                        className={`powertrain-description ${option.highlight ? 'highlight' : ''
                                            }`}
                                    >
                                        {option.description}
                                    </Text>
                                )}
                            </Space>
                            <Tooltip title="More Info">
                                <InfoCircleOutlined className="powertrain-info-icon" />
                            </Tooltip>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Radio.Group>
    );
};

export default Powertrain;
