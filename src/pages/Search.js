import React from 'react';
import { Link } from 'react-router-dom/cjs/react-router-dom.min';
import searchAlbumsAPI from '../services/searchAlbumsAPI';
import Header from '../Components/Header';

class Search extends React.Component {
  state = {
    artist: '',
    button: true,
    search: false,
    artistName: [],
    resultApi: [],
    request: true,
  };

  componentDidUpdate(prevProps, prevState) {
    const { artist } = this.state;

    if (prevState.artist !== artist && artist.length > 1) {
      this.setState({ button: false });
    }

    if (prevState.artist !== artist && artist.length < 2) {
      this.setState({ button: true });
    }
  }

  searchArtist = async (event) => {
    event.preventDefault();

    const { artist } = this.state;

    this.setState({
      search: true,
      request: true,
      artistName: artist,
    });

    try {
      const result = await searchAlbumsAPI(artist);

      if (result.length > 0) {
        this.setState({
          resultApi: result,
          search: false,
          artist: '',
        });
      } else {
        this.setState({
          search: false,
          request: false,
          artist: '',
        });
      }
    } catch (error) {
      console.error(error);
      this.setState({
        search: false,
        request: false,
      });
    }
  };

  handlerInput = (event) => {
    const { name, type, value, checked } = event.target;
    const values = type === 'checkbox' ? checked : value;

    this.setState({
      [name]: values,
    });
  };

  renderAlbum = (result) => (
    <div className="albuns" key={ result.collectionId }>
      <img
        src={ result.artworkUrl100 }
        alt={ result.collectionName }
      />
      <p>{ result.collectionName }</p>
      <h3>{ result.artistName }</h3>
      <Link
        to={ `/album/${result.collectionId}` }
        data-testid={ `link-to-album-${result.collectionId}` }
      >
        Ver álbum
      </Link>
    </div>
  );

  renderHeading = () => (
    <div className="search-heading">
      <h1>Explore novas músicas</h1>
      <p>Encontre seus artistas e álbuns favoritos.</p>
    </div>
  );

  renderSearchBar = () => {
    const { artist, button } = this.state;

    return (
      <div className="search-bar">
        <div className="search-input-container">
          <span className="search-icon">⌕</span>
          <input
            className="search-input"
            type="text"
            name="artist"
            placeholder="Digite o nome de um artista..."
            value={ artist }
            onChange={ this.handlerInput }
            data-testid="search-artist-input"
          />
        </div>

        <button
          className="search-button"
          type="submit"
          data-testid="search-artist-button"
          disabled={ button }
        >
          Pesquisar
        </button>
      </div>
    );
  };

  renderResults = () => {
    const { request, artistName, resultApi } = this.state;

    if (!request) {
      return (
        <h3 className="no-search">
          Nenhum álbum foi encontrado
        </h3>
      );
    }

    return (
      <>
        <h1 className="result-search">
          { artistName.length >= 1
            ? `Resultado de álbuns de: ${artistName}`
            : '' }
        </h1>

        <div className="album-container">
          { resultApi.map(this.renderAlbum) }
        </div>
      </>
    );
  };

  render() {
    const { search } = this.state;

    if (search) {
      return <div className="spinner-pages" />;
    }

    return (
      <div data-testid="page-search">
        <Header />
        <main>
          <form onSubmit={ this.searchArtist }>
            { this.renderHeading() }
            { this.renderSearchBar() }
            { this.renderResults() }
          </form>
        </main>
      </div>
    );
  }
}

export default Search;
