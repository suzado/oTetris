import { memo } from 'react';
import './Cell.css';

interface CellProps {
  color: string | null;
  ghost?: boolean;
}

export const Cell = memo(function Cell({ color, ghost }: CellProps) {
  const className = `cell${color ? ' filled' : ' empty'}${ghost ? ' ghost' : ''}`;
  return (
    <div
      className={className}
      style={color && !ghost ? { backgroundColor: color } : ghost && color ? { borderColor: color } : undefined}
    />
  );
});
