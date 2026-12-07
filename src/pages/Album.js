import React from 'react';
import PropTypes from 'prop-types';
import getMusics from '../services/musicsAPI';
import MusicCard from '../Components/MusicCard';
import Header from '../Components/Header';

class Album extends React.Component {
  state = {
    artistName: '',
    collectionName: '',
    artworkUrl: '',
    resultApi: [],
    load: false,
  };

  async componentDidMount() {
    const { match: { params: { id } } } = this.props;

    const result = await getMusics(id);
    const resultApi = result;
    this.setState({ resultApi }, () => this.setState({
      artistName: result[0].artistName,
      collectionName: result[0].collectionName,
      artworkUrl: result[0].artworkUrl100,
    }));
  }

  render() {
    const { artistName, collectionName, artworkUrl, resultApi, load } = this.state;
    if (load) {
      return <div className="spinner-pages" />;
    }
    return (
      <div>
        <Header />
        <div className="album-details" data-testid="page-album">
          <img
            className="album-details-cover"
            src={ artworkUrl }
            alt={ collectionName }
          />

          <div className="album-details-info">
            <span className="album-label">ÁLBUM</span>

            <h1 data-testid="album-name">
              { collectionName }
            </h1>

            <p data-testid="artist-name">
              { artistName }
            </p>
          </div>
        </div>
        <MusicCard musics={ resultApi } />
      </div>
    );
  }
}

Album.propTypes = {
  match: PropTypes.shape().isRequired,
};

export default Album;
