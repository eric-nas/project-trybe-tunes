import React from 'react';
import PropTypes from 'prop-types';
import { createUser } from '../services/userAPI';
import perfilImage from '../images/perfil.png';

class Login extends React.Component {
  state = {
    input: '',
    loggin: false,
    email: '',
    image: perfilImage,
    description: '',
  };

  handleFileInput = (event) => {
    const arquivo = event.target.files[0];

    if (!arquivo) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      this.setState({
        image: e.target.result,
      });
    };

    reader.readAsDataURL(arquivo);
  };

  handleInput = (event) => {
    const { value, name } = event.target;

    this.setState({
      [name]: value,
    });
  };

  handleSubmit = async (event) => {
    event.preventDefault();

    const { input, email, image, description } = this.state;
    const { history } = this.props;

    this.setState({ loggin: true });

    await createUser({
      name: input.trim(),
      email: email.trim(),
      image,
      description,
    });

    history.push('/search');
  };

  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  render() {
    const { loggin, input, email, image } = this.state;

    const isFormInvalid = input.trim().length <= 2
      || !this.validateEmail(email.trim());

    if (loggin) {
      return <div className="spinner-pages" />;
    }

    return (
      <div data-testid="page-login" className="page-login">
        <div className="login-card">
          <header className="login-heading">
            <h1>TrybeTunes</h1>
            <p>Entre para descobrir suas músicas favoritas.</p>
          </header>

          <form onSubmit={ this.handleSubmit }>
            <div className="login-avatar-wrapper">
              <label
                className="login-avatar-label"
                htmlFor="profile-image"
              >
                <img
                  src={ image }
                  alt="Pré-visualização da foto de perfil"
                  className="perfilimg"
                />
                <span>Alterar foto</span>
              </label>

              <input
                id="profile-image"
                className="login-file-input"
                type="file"
                accept="image/*"
                onChange={ this.handleFileInput }
              />
            </div>

            <div className="login-fields">
              <label htmlFor="name">Nome</label>
              <input
                data-testid="login-name-input"
                type="text"
                id="name"
                name="input"
                placeholder="Digite seu nome"
                value={ input }
                onChange={ this.handleInput }
              />

              <label htmlFor="email">E-mail</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Digite seu e-mail"
                value={ email }
                onChange={ this.handleInput }
              />
            </div>

            <button
              id="login-button"
              type="submit"
              disabled={ isFormInvalid }
              data-testid="login-submit-button"
            >
              Entrar
            </button>
          </form>
        </div>
      </div>
    );
  }
}

Login.propTypes = {
  history: PropTypes.shape({
    push: PropTypes.func.isRequired,
  }).isRequired,
};

export default Login;
