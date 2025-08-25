import React from "react";
import { ChevronLeft, Edit, Trash2 } from "lucide-react";

interface CompanyHeaderProps {
  name: string;
  onEdit: () => void;
  onDelete: () => void;
}

const CompanyHeader: React.FC<CompanyHeaderProps> = ({ name, onEdit, onDelete }) => {
  return (
    <div className="company-header">
      <div className="company-header__left">
        <ChevronLeft className="company-header__icon company-header__icon--back" />
        <h2 className="company-header__title">{name}</h2>
      </div>
      <div className="company-header__actions">
        <button className="company-header__button" onClick={onEdit}>
          <Edit className="company-header__icon company-header__icon--edit" />
        </button>
        <button className="company-header__button" onClick={onDelete}>
          <Trash2 className="company-header__icon company-header__icon--delete" />
        </button>
      </div>
    </div>
  );
};

export default CompanyHeader; 