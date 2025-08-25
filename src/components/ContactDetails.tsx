import React from "react";
import { Edit } from "lucide-react";
import { Field } from "../types";

interface ContactDetailsProps {
  title: string;
  fields: Field[];
  onEdit: () => void;
}

const ContactDetails: React.FC<ContactDetailsProps> = ({ title, fields, onEdit }) => (
  <div className="details">
    <div className="details__header">
      <h3 className="details__title">{title}</h3>
      <button className="details__edit-button" onClick={onEdit}>
        <Edit size={14} />
        Edit
      </button>
    </div>
    <div className="details__content">
      {fields.map(({ label, value }, idx) => (
        <p key={idx} className="details__field">
          <span className="details__field-label">{label}</span> {value}
        </p>
      ))}
    </div>
  </div>
);

export default ContactDetails; 