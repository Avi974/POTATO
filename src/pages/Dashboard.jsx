import React, { useEffect, useState } from 'react';
import endPoints from '../app/api';
import { COUNTS, GRANULARITIES, PAIRS } from '../app/data';
import Button from '../components/Button';
import PriceChart from '../components/PriceChart';
import Select from '../components/Select';
import Technicals from '../components/Technicals';
import TitleHead from '../components/TitleHead';

// Fallback options used when backend is unavailable
const FALLBACK_OPTIONS = {
  pairs: PAIRS,
  granularities: GRANULARITIES,
};

function Dashboard() {

  const [ selectedPair, setSelectedPair ] = useState(PAIRS[0].value);
  const [ selectedGran, setSelectedGran ] = useState(GRANULARITIES[0].value);
  const [ technicalsData, setTechnicalsData ] = useState(null);
  const [ priceData, setPriceData ] = useState(null);
  const [ selectedCount, setSelectedCount ] = useState(COUNTS[0].value);
  const [ options, setOptions ] = useState(FALLBACK_OPTIONS);

  useEffect(() => {
    loadOptions();
  }, []);

  const handleCountChange = (count) => {
    setSelectedCount(count);
    loadPrices(count);
  }

  const loadOptions = async () => {
    try {
      const data = await endPoints.options();
      if (data) {
        setOptions(data);
        setSelectedGran(data.granularities[0].value);
        setSelectedPair(data.pairs[0].value);
      }
    } catch (err) {
      // Backend not available — use local fallback data silently
      console.warn('Backend unavailable, using fallback options.');
    }
  }

  const loadPrices = async (count) => {
    try {
      const data = await endPoints.prices(selectedPair, selectedGran, count);
      if (data) setPriceData(data);
    } catch (err) {
      console.warn('Could not load prices:', err.message);
    }
  }

  const loadTechnicals = async () => {
    try {
      const data = await endPoints.technicals(selectedPair, selectedGran);
      if (data) {
        setTechnicalsData(data);
        loadPrices(selectedCount);
      }
    } catch (err) {
      console.warn('Could not load technicals:', err.message);
    }
  }

  return (
    <div>
      <TitleHead title="Options" />
      <div className="segment options">
        <Select 
          name="Currency"
          title="Select currency"
          options={options.pairs}
          defaultValue={selectedPair}
          onSelected={setSelectedPair}
        />
        <Select 
          name="Granularity"
          title="Select granularity"
          options={options.granularities}
          defaultValue={selectedGran}
          onSelected={setSelectedGran}
        />
        <Button text="Load" handleClick={() => loadTechnicals()} />
      </div>
      <TitleHead title="Technicals" />
      { technicalsData && <Technicals data={technicalsData} /> }
      { !technicalsData && (
        <div className="segment">
          <p style={{ color: '#888', fontStyle: 'italic' }}>
            Select a currency pair and granularity, then click <strong>Load</strong> to view technicals.
          </p>
        </div>
      )}
      <TitleHead title="Price Chart" />
      { priceData && <PriceChart
        selectedCount={selectedCount}
        selectedPair={selectedPair}
        selectedGranularity={selectedGran}
        handleCountChange={handleCountChange}
        priceData={priceData}
      />}
      { !priceData && (
        <div className="segment" id="price-chart-holder" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ color: '#888', fontStyle: 'italic' }}>
            Price chart will appear here after loading data.
          </p>
        </div>
      )}
    </div>
  )
}

export default Dashboard