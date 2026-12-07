import React from 'react';
import { Link } from 'react-router-dom/cjs/react-router-dom.min';
import { getUser } from '../services/userAPI';

import foneImage from '../images/fone.png';
import lupa from '../images/lupa.png';
import favorite from '../images/Favoritos.png';
import profile from '../images/profile.png';

class Header extends React.Component {
  state = {
    login: true,
    users: '',
    userImage: '',
  };

  async componentDidMount() {
    const user = await getUser();

    this.setState({
      login: false,
      users: user.name,
      userImage: user.image,
    });
  }

  render() {
    const { login, users, userImage } = this.state;

    return (
      <header
        data-testid="header-component"
        className="Header"
      >
        <div className="sidebar-brand">
          <img src={ foneImage } alt="Trybe Tunes" />
          <h2>
            Trybe
            <span>Tunes</span>
          </h2>
        </div>

        <nav className="sidebar-nav">
          <Link
            to="/search"
            data-testid="link-to-search"
            className="sidebar-link"
          >
            <img src={ lupa } alt="" />
            <span>Buscar músicas</span>
          </Link>

          <Link
            to="/favorites"
            data-testid="link-to-favorites"
            className="sidebar-link"
          >
            <img src={ favorite } alt="" />
            <span>Favoritos</span>
          </Link>

          <Link
            to="/profile"
            data-testid="link-to-profile"
            className="sidebar-link"
          >
            <img src={ profile } alt="" />
            <span>Perfil</span>
          </Link>
        </nav>

        <div className="sidebar-user">
          {login ? (
            <div className="spinner-header" />
          ) : (
            <div className="user-container">
              <img
                src={ userImage }
                className="user-img"
                alt="Foto do usuário"
              />

              <div>
                <p data-testid="header-user-name">{users}</p>
                <span>Sua conta</span>
              </div>
            </div>
          )}
        </div>
      </header>
    );
  }
}

export default Header;
