import React, { useState } from 'react';
import { Dropdown, Badge } from 'react-bootstrap';

const AVAILABLE_MODELS = [
  { id: 'models/gemini-2.5-flash', name: 'Gemini 2.5 Flash', description: 'Fast, efficient' },
  
];

const ModelSelector = ({ currentModel, onModelChange }) => {
  const [show, setShow] = useState(false);

  return (
    <Dropdown show={show} onToggle={() => setShow(!show)} className="model-dropdown">
      <Dropdown.Toggle variant="outline-secondary" size="sm">
        {AVAILABLE_MODELS.find(m => m.id === currentModel)?.name || 'Select Model'}
      </Dropdown.Toggle>

      <Dropdown.Menu>
        {AVAILABLE_MODELS.map(model => (
          <Dropdown.Item
            key={model.id}
            active={model.id === currentModel}
            onClick={() => {
              onModelChange(model.id);
              setShow(false);
            }}
          >
            <div>
              <strong>{model.name}</strong>
              <Badge bg="secondary" className="ms-2">New</Badge>
            </div>
            <small className="text-muted">{model.description}</small>
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default ModelSelector;