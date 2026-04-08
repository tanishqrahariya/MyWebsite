import React from 'react';

interface PlaceholderProps {
  width?: string;
  height?: string;
  text?: string;
  bgColor?: string;
  textColor?: string;
}

const Placeholder: React.FC<PlaceholderProps> = ({
  width = '100%',
  height = '300px',
  text = 'Image Placeholder',
  bgColor = '#0077b6',
  textColor = '#ffffff'
}) => {
  const style = {
    width,
    height,
    backgroundColor: bgColor,
    color: textColor,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.2rem',
    fontWeight: 'bold' as const,
    borderRadius: '8px',
    overflow: 'hidden'
  };

  return (
    <div style={style}>
      {text}
    </div>
  );
};

export default Placeholder;
