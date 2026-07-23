import React, { useEffect, useState } from 'react'
import endPoints from '../app/api';
import Headline from './Headline';
import TitleHead from './TitleHead'

function Headlines() {

  const [headlines, setHeadlines] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
      loadHeadlines();
  }, [])

  const loadHeadlines = async () => {
      try {
          const data = await endPoints.headlines();
          if (data) setHeadlines(data);
      } catch (err) {
          console.warn('Headlines unavailable:', err.message);
          setError(true);
      }
  }

  return (
    <div>
        <TitleHead title="Headlines" />
        <div className="segment">
          {
            headlines && headlines.map((item, index) => {
              return <Headline data={item} key={index} />
            })
          }
          {
            !headlines && (
              <p style={{ color: '#888', fontStyle: 'italic' }}>
                {error
                  ? 'Backend unavailable — headlines cannot be loaded right now.'
                  : 'Loading headlines...'}
              </p>
            )
          }
        </div>
    </div>
  )
}

export default Headlines