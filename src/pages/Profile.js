import React from 'react';
import { Link } from 'react-router-dom/cjs/react-router-dom.min';
import { getUser } from '../services/userAPI';
import Header from '../Components/Header';

class Profile extends React.Component {
  state = {
    load: false,
    name: '',
    email: '',
    image: '',
  };

  async componentDidMount() {
    this.setState({ load: true });
    const result = await getUser();
    this.setState({
      load: false,
      name: result.name,
      email: result.email,
      image: result.image,
    });
  }

  render() {
    const { load, name, email, image } = this.state;

    if (load) {
      return <div className="spinner-pages" />;
    }

    return (
      <div data-testid="page-profile">
        <Header />
        <main className="profile-page">
          <div className="profile-info">
            <div className="profile-heading">
              <span className="profile-label">MINHA CONTA</span>
              <h1>Meu perfil</h1>
              <p>Suas informações pessoais</p>
            </div>

            <img
              className="profile-img"
              data-testid="profile-image"
              src={ image }
              alt="Foto do usuário"
            />

            <div className="profile-field">
              <span>Nome</span>
              <p>{name}</p>
            </div>

            <div className="profile-field">
              <span>E-mail</span>
              <p>{email}</p>
            </div>

            <Link className="profile-edit" to="/profile/edit">
              Editar perfil
            </Link>
          </div>
        </main>
      </div>
    );
  }
}

export default Profile;
