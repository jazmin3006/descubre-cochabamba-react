import { useState } from 'react'
import { places } from '../data/places.js'

function PlaceImage({ place, modal = false }) {
  return <PlacePhoto key={place.image || ''} place={place} modal={modal} />
}

function PlacePhoto({ place, modal }) {
  const [failedSources, setFailedSources] = useState([])
  const catalogImage = places.find((item) => item.name === place.name)?.image
  const source = [place.image, catalogImage].find((url) => url && !failedSources.includes(url))
  const markFailed = () => setFailedSources((failed) => [...failed, source])

  return (
    <div className={`place-image${modal ? ' modal-image' : ''}${source ? '' : ' image-error'}`}>
      {source && (
        <img
          src={source}
          alt={`Fotografía de ${place.name}`}
          loading={modal ? 'eager' : 'lazy'}
          onError={markFailed}
          onLoad={({ currentTarget }) => {
            if (currentTarget.naturalWidth <= 1 || currentTarget.naturalHeight <= 1) markFailed()
          }}
        />
      )}
      {!source && <span aria-hidden="true">{place.name}</span>}
      {!modal && <span className="image-label">{place.category.toUpperCase()}</span>}
    </div>
  )
}

export default PlaceImage
