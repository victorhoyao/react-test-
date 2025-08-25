import React from "react";
import {
  Briefcase,
  HardHat,
  Users,
  Settings,
  LogOut,
  Search,
} from "lucide-react";
import logo from '../assets/icon/logo.png';
import account from '../assets/icon/account.png';

const Sidebar: React.FC = () => {
  return (
    <div className="sidebar">
      {/* Left mini bar */}
      <div className="sidebar__mini-bar">
        <div className="sidebar__mini-bar-top">
          <img 
            src={logo} 
            alt="logo" 
            className="sidebar__logo" 
          />
          <img 
            src={account} 
            alt="account" 
            className="sidebar__account" 
          />
          <button className="sidebar__mini-button">
            <Search size={20} />
          </button>
        </div>
        <div className="sidebar__mini-bar-bottom">
          <button className="sidebar__mini-button sidebar__mini-button--settings">
            <Settings size={18} />
          </button>
          <button className="sidebar__mini-button sidebar__mini-button--logout">
            <LogOut size={18} />
          </button>
        </div>
      </div>
      
      {/* Sidebar navigation */}
      <div className="sidebar__navigation">
        <div>
          <div className="sidebar__header">
            <h1 className="sidebar__title">Oak Tree Cemetery</h1>
            <p className="sidebar__subtitle">Process Manager</p>
          </div>
          <div className="sidebar__nav-buttons">
            <button className="sidebar__nav-button sidebar__nav-button--active">
              <Briefcase size={18} />
              Organizations
            </button>
            <button className="sidebar__nav-button sidebar__nav-button--inactive">
              <HardHat size={18} />
              Contractors
            </button>
            <button className="sidebar__nav-button sidebar__nav-button--inactive">
              <Users size={18} />
              Clients
            </button>
          </div>
        </div>
        <div className="sidebar__footer">
          All Funeral Services © 2015–2025
        </div>
      </div>
    </div>
  );
};

export default Sidebar; 