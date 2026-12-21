import React from 'react';
import PropTypes from 'prop-types';
import { getUser, updateUser } from '../services/userAPI';
import Header from '../Components/Header';

class ProfileEdit extends React.Component {
  state = {
    load: false,
    name: '',
    email: '',
    image: '',
    button: false,
  };

  async componentDidMount() {
    this.setState({
      load: true,
    });
    const result = await getUser();
    this.setState({
      load: false,
      name: result.name,
      email: result.email,
      image: result.image,
      description: result.description,
    });
  }

  hanlderChange = (event) => {
    const { type, value, checked } = event.target;
    const { name, email } = this.state;
    const emailValid = this.validateEmail(email);
    if (name.length > 0 && email.length > 0 && emailValid) {
      this.setState({
        button: false,
      });
    } else {
      this.setState({
        button: true,
      });
    }
    const values = type === 'checkbox' ? checked : value;
    this.setState({
      [event.target.name]: values,
    });
  };

  handlerFileInput = (event) => {
    const arquivo = event.target.files[0];
    const reader = new FileReader();

    reader.onload = (e) => {
      const images = e.target.result;
      this.setState({
        image: images,
      });
    };
    reader.readAsDataURL(arquivo);
  };

  UserName = async () => {
    const { name, email, image, description } = this.state;
    const { history } = this.props;
    this.setState({
      load: true,
    });
    await updateUser({
      name,
      email,
      image,
      description,
    });
    history.push('/profile');
  };

  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  render() {
    const { load, name, email, image, button } = this.state;
    if (load) {
      return <div className="spinner-pages" />;
    }
    return (
      <div data-testid="page-profile-edit">
        <Header />
        <main className="profile-edit-page">
          <div className="profile-edit-card">
            <div className="profile-edit-heading">
              <span>MINHA CONTA</span>
              <h1>Editar perfil</h1>
              <p>Atualize suas informações pessoais</p>
            </div>

            <label
              className="profile-edit-image"
              htmlFor="edit-profile-image"
            >
              <img
                src={ image }
                alt="Foto do usuário"
                className="profile-edit-avatar-img"
              />
              <span>Alterar foto</span>
            </label>

            <input
              id="edit-profile-image"
              className="profile-edit-file-input"
              type="file"
              accept="image/*"
              onChange={ this.handlerFileInput }
            />

            <div className="profile-edit-fields">
              <label htmlFor="edit-name">Nome</label>
              <input
                type="text"
                id="edit-name"
                data-testid="edit-input-name"
                value={ name }
                name="name"
                onChange={ this.hanlderChange }
              />

              <label htmlFor="edit-email">E-mail</label>
              <input
                type="email"
                id="edit-email"
                data-testid="edit-input-email"
                value={ email }
                name="email"
                onChange={ this.hanlderChange }
              />
            </div>

            <button
              type="button"
              data-testid="edit-button-save"
              onClick={ this.UserName }
              disabled={ button }
            >
              Salvar alterações
            </button>
          </div>
        </main>
      </div>
    );
  }
}

ProfileEdit.propTypes = {
  history: PropTypes.shape({
    push: PropTypes.func.isRequired,
  }).isRequired,
};

export default ProfileEdit;
