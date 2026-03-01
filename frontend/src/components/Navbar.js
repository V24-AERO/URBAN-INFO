import React from 'react';

const Navbar = ({ role, onLogout }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          Urban Info
        </a>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {role === 'Municipal Authority' && (
              <li className="nav-item">
                <a className="nav-link" href="#municipal">
                  Create Project
                </a>
              </li>
            )}
            {role === 'Contractor' && (
              <li className="nav-item">
                <a className="nav-link" href="#contractor">
                  My Projects
                </a>
              </li>
            )}
            {(role === 'Ward Member' || role === 'Municipal Authority') && (
              <li className="nav-item">
                <a className="nav-link" href="#approval">
                  Approvals
                </a>
              </li>
            )}
            <li className="nav-item">
              <a className="nav-link" href="#infrastructure">
                Infrastructure
              </a>
            </li>
          </ul>
          <button className="btn btn-outline-danger" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;