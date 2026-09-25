/**
 * Mullege Coffee Exporter Plc - Real-Time Coffee Origins Weather & Microclimate Engine
 * Fetches real-time meteorological data for Bita Farm Private Estate and key washing stations
 * across Ethiopia's iconic coffee growing zones using the Open-Meteo Ethiopian Highlands Barometer.
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MullegeWeather = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const CACHE_KEY = 'mullege_weather_cache_v2';
  const UNIT_KEY = 'mullege_weather_unit';
  const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

  // Station definitions matching MAP_DATA in ethiopia-map.js
  const STATIONS = [
    {
      id: 'st-bita',
      regionId: 'kaffa',
      name: 'Bita Farm Private Estate',
      shortName: 'Bita Farm',
      amName: 'ቢታ የግል እርሻ',
      regionName: 'Kaffa',
      lat: 7.22,
      lng: 36.05,
      altitude: '1,950 – 2,150 m',
      category: 'estate',
      icon: '🌱',
      color: '#10b981',
      badge: 'Flagship Organic Estate',
      microclimateNote: 'Virgin cloud forest canopy shields indigenous Arabica trees from intense sunlight. Dense morning mists moderate diurnal temperature swings, promoting dense bean cellular structure and intense sugar concentration.',
      dryingAdvice: 'Shaded parabolic beds mitigate high cloud-forest humidity. Cherries dry slowly over 18–24 days for deep berry sweetness.'
    },
    {
      id: 'st-hama',
      regionId: 'yirgacheffe',
      name: 'Hama Washing Station',
      shortName: 'Hama Station',
      amName: 'ሃማ ማጠቢያ ጣቢያ',
      regionName: 'Yirgacheffe',
      lat: 6.16,
      lng: 38.21,
      altitude: '1,950 – 2,200 m',
      category: 'washing_mill',
      icon: '💧',
      color: '#f59e0b',
      badge: 'Eco Wet Mill · 180 Raised Beds',
      microclimateNote: 'Misty high-elevation Gedeo plateau with severe nocturnal temperature drop. Extreme day/night thermal differential concentrates delicate floral monoterpenes and vibrant bergamot acidity.',
      dryingAdvice: 'High UV highland sun delivers rapid daytime moisture loss; parchment is raked hourly and covered during midday sun peaks.'
    },
    {
      id: 'st-dongora',
      regionId: 'sidama',
      name: 'Dongora Washing Mill',
      shortName: 'Dongora Mill',
      amName: 'ዶንጎራ እሸት መፈልፈያ',
      regionName: 'Sidama',
      lat: 6.74,
      lng: 38.45,
      altitude: '1,900 – 2,050 m',
      category: 'washing_mill',
      icon: '💧',
      color: '#eab308',
      badge: 'Washing & Sun-Drying · 4C Verified',
      microclimateNote: 'Rolling fertile volcanic plateau surrounded by natural acacia. Consistent mountain rainfall and breezy afternoons create ideal conditions for crisp cane sweetness and stone fruit balance.',
      dryingAdvice: 'Optimal African raised bed airflow allows even parchment moisture drawdown to the precise 10.5–11.5% export spec.'
    },
    {
      id: 'st-uraga',
      regionId: 'guji',
      name: 'Uraga Highland Station',
      shortName: 'Uraga Station',
      amName: 'ኡራጋ ከፍተኛ ጣቢያ',
      regionName: 'Guji',
      lat: 5.86,
      lng: 38.98,
      altitude: '2,000 – 2,350 m',
      category: 'highland',
      icon: '⛰️',
      color: '#ec4899',
      badge: 'Highland Natural Station (2,300m)',
      microclimateNote: 'One of the highest coffee microclimates on earth. Ultra-cold mountain nights decelerate cherry ripening to 9+ months, synthesizing staggering wild strawberry and exotic passion fruit esters.',
      dryingAdvice: 'Sun-dried naturals dry on raised bamboo mesh under high UV mountain light with 21-day slow cure.'
    },
    {
      id: 'st-limu',
      regionId: 'limu',
      name: 'Limu Kossa Agroforest Mill',
      shortName: 'Limu Kossa',
      amName: 'ሊሙ ኮሳ እርሻ ጣቢያ',
      regionName: 'Limu & Jimma',
      lat: 7.85,
      lng: 36.85,
      altitude: '1,600 – 1,950 m',
      category: 'washing_mill',
      icon: '💧',
      color: '#06b6d4',
      badge: 'Agroforestry Eco Wet Mill',
      microclimateNote: 'Southwestern river-basin agroforest with ancient canopy shade. Constant humidity and rich humus soil produce clean, sparkling malic apple acidity and balanced sweetness.',
      dryingAdvice: 'Modernized parabolic drying tunnels protect parchment during southwestern afternoon shower cycles.'
    },
    {
      id: 'st-bedeno',
      regionId: 'harrar',
      name: 'Bedeno Sun-Drying Mill',
      shortName: 'Bedeno Mill',
      amName: 'በደኖ ማድረቂያ ጣቢያ',
      regionName: 'Harrar',
      lat: 9.31,
      lng: 42.12,
      altitude: '1,600 – 2,000 m',
      category: 'washing_mill',
      icon: '☀️',
      color: '#f97316',
      badge: 'Traditional Sun-Cured Yards',
      microclimateNote: 'Arid eastern highland plateau with dry desert breezes and intense sun. The dry air allows cherries to dry directly on trees and stone patios without fermentation rot.',
      dryingAdvice: 'Ideal natural sun-drying conditions with low humidity (<40% RH); locks in wild berry and baker\'s mocha profile.'
    },
    {
      id: 'st-addis',
      regionId: 'addis',
      name: 'Addis Export Terminal & Q-Lab',
      shortName: 'Addis Ababa HQ',
      amName: 'አዲስ አበባ ኤክስፖርት ላብ',
      regionName: 'Addis Ababa',
      lat: 9.01,
      lng: 38.76,
      altitude: '2,355 m',
      category: 'export_hub',
      icon: '🏢',
      color: '#3b82f6',
      badge: 'Q-Grader Cupping Lab & 3 Plants',
      microclimateNote: 'High-altitude dry central corridor. Controlled warehouse ambient conditions preserve parchment moisture integrity before optical laser sorting and GrainPro hermetic container stuffing.',
      dryingAdvice: 'Climate-controlled warehouse maintained at 11% equilibrium moisture for global container shipping.'
    }
  ];

  // WMO Weather Interpretation Table
  const WMO_DESCRIPTIONS = {
    0: { label: 'Clear Sky / Sunny', amLabel: 'ፀሐያማ ጥርት ያለ አየር', icon: '☀️', condition: 'sunny', dryingRating: 'Optimal Sun-Drying' },
    1: { label: 'Mainly Clear', amLabel: 'በአብዛኛው ጥርት ያለ', icon: '🌤️', condition: 'fair', dryingRating: 'High UV Drying' },
    2: { label: 'Partly Cloudy', amLabel: 'ከፊል ደመናማ', icon: '⛅', condition: 'partly_cloudy', dryingRating: 'Gentle Shade Drying' },
    3: { label: 'Overcast Cloud Canopy', amLabel: 'ሙሉ ደመናማ', icon: '☁️', condition: 'cloudy', dryingRating: 'Slow Maturation' },
    45: { label: 'Highland Mist / Fog', amLabel: 'ከፍተኛ ጉም / ጭጋግ', icon: '🌫️', condition: 'fog', dryingRating: 'Cover Drying Beds' },
    48: { label: 'Depositing Rime Fog', amLabel: 'ቀዝቃዛ የደን ጭጋግ', icon: '🌫️', condition: 'fog', dryingRating: 'Cloud Forest Mist' },
    51: { label: 'Light Highland Drizzle', amLabel: 'ቀላል የካፋ ካፊያ', icon: '🌦️', condition: 'drizzle', dryingRating: 'Tarps Active on Beds' },
    53: { label: 'Moderate Drizzle', amLabel: 'መካከለኛ ካፊያ', icon: '🌦️', condition: 'drizzle', dryingRating: 'Tarp Bed Covers' },
    55: { label: 'Dense Drizzle', amLabel: 'ከባድ ካፊያ', icon: '🌧️', condition: 'drizzle', dryingRating: 'Raised Beds Covered' },
    61: { label: 'Slight Rain Showers', amLabel: 'ቀላል የተፋሰስ ዝናብ', icon: '🌧️', condition: 'rain', dryingRating: 'Wet Mill Water Catch' },
    63: { label: 'Moderate Rain', amLabel: 'መካከለኛ ዝናብ', icon: '🌧️', condition: 'rain', dryingRating: 'Spring Catchment Flow' },
    65: { label: 'Heavy Rain', amLabel: 'ከባድ ዝናብ', icon: '🌧️', condition: 'rain', dryingRating: 'Eco Pulper Water Replenish' },
    80: { label: 'Scattered Showers', amLabel: 'አልፎ አልፎ ዝናብ', icon: '🌦️', condition: 'showers', dryingRating: 'Intermittent Showers' },
    81: { label: 'Moderate Showers', amLabel: 'ተከታታይ ዝናብ', icon: '🌦️', condition: 'showers', dryingRating: 'Spring River Flow' },
    82: { label: 'Violent Highland Showers', amLabel: 'ኃይለኛ የተራራ ዝናብ', icon: '⛈️', condition: 'showers', dryingRating: 'Beds Fully Secured' },
    95: { label: 'Highland Thunderstorm', amLabel: 'ነጎድጓዳማ ዝናብ', icon: '⛈️', condition: 'thunder', dryingRating: 'Monsoon Replenishment' }
  };

  // Realistic seasonal baseline fallback for each station if network fails
  const FALLBACK_WEATHER = {
    'st-bita': { tempC: 19.2, humidity: 82, apparentC: 19.8, precipitation: 0.1, weatherCode: 51, windSpeed: 5.4 },
    'st-hama': { tempC: 20.4, humidity: 76, apparentC: 21.0, precipitation: 0.0, weatherCode: 2, windSpeed: 6.8 },
    'st-dongora': { tempC: 21.5, humidity: 68, apparentC: 22.1, precipitation: 0.0, weatherCode: 1, windSpeed: 7.2 },
    'st-uraga': { tempC: 17.8, humidity: 62, apparentC: 17.0, precipitation: 0.0, weatherCode: 1, windSpeed: 8.5 },
    'st-limu': { tempC: 20.1, humidity: 79, apparentC: 20.5, precipitation: 0.2, weatherCode: 80, windSpeed: 4.8 },
    'st-bedeno': { tempC: 25.8, humidity: 34, apparentC: 25.4, precipitation: 0.0, weatherCode: 0, windSpeed: 10.2 },
    'st-addis': { tempC: 22.4, humidity: 42, apparentC: 21.9, precipitation: 0.0, weatherCode: 1, windSpeed: 9.0 }
  };

  let weatherStore = {};
  let currentUnit = localStorage.getItem(UNIT_KEY) || 'C';
  let isFetching = false;
  let lastUpdated = null;
  const subscribers = new Set();

  function parseWmo(code) {
    return WMO_DESCRIPTIONS[code] || {
      label: 'Partly Cloudy',
      amLabel: 'ከፊል ደመናማ',
      icon: '⛅',
      condition: 'partly_cloudy',
      dryingRating: 'Normal Drying'
    };
  }

  function getDryingAdvisory(humidity, weatherCode) {
    if (weatherCode >= 51 && weatherCode <= 99) {
      return {
        status: 'warning',
        text: 'Precipitation Active · Raised Bed Covers Deployed',
        amText: 'ዝናብ ስላለ የማድረቂያ አልጋዎች ተሸፍነዋል',
        icon: '🌧️'
      };
    }
    if (humidity < 45) {
      return {
        status: 'optimal',
        text: 'Rapid Drying Window · High Moisture Evaporation',
        amText: 'ፈጣን የማድረቂያ ወቅት · ጥሩ እርጥበት ቅነሳ',
        icon: '☀️'
      };
    }
    if (humidity <= 68) {
      return {
        status: 'optimal',
        text: 'Optimal Equilibrium for African Raised Beds',
        amText: 'ለተነጠፉ የማድረቂያ አልጋዎች ምቹ ሁኔታ',
        icon: '✨'
      };
    }
    if (humidity <= 80) {
      return {
        status: 'moderate',
        text: 'Humid Mountain Canopy · Gradual Sugar Maturation',
        amText: 'እርጥበታማ የደን አየር · የጣፋጭነት ዕድገት',
        icon: '⛅'
      };
    }
    return {
      status: 'high_humidity',
      text: 'High Atmospheric Moisture · Aerate Parchment',
      amText: 'ከፍተኛ እርጥበት · ቡናውን አየር ማሰጠት',
      icon: '🌫️'
    };
  }

  function celsiusToFahrenheit(c) {
    return (c * 9) / 5 + 32;
  }

  function formatTemp(celsius, unit = currentUnit) {
    if (celsius === undefined || celsius === null || isNaN(celsius)) return '--';
    if (unit === 'F') {
      return `${Math.round(celsiusToFahrenheit(celsius))}°F`;
    }
    return `${Math.round(celsius)}°C`;
  }

  function formatTempDual(celsius) {
    if (celsius === undefined || celsius === null || isNaN(celsius)) return '--';
    const c = Math.round(celsius);
    const f = Math.round(celsiusToFahrenheit(celsius));
    return currentUnit === 'F' ? `${f}°F (${c}°C)` : `${c}°C (${f}°F)`;
  }

  function notifySubscribers() {
    subscribers.forEach(cb => {
      try { cb(weatherStore, currentUnit, lastUpdated); } catch (err) { console.error('Weather callback err:', err); }
    });
  }

  function loadCachedData() {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.timestamp && (Date.now() - parsed.timestamp < CACHE_TTL_MS) && parsed.data) {
          weatherStore = parsed.data;
          lastUpdated = new Date(parsed.timestamp);
          return true;
        }
      }
    } catch (e) {
      // ignore
    }
    return false;
  }

  function applyFallbackData() {
    STATIONS.forEach(st => {
      const fb = FALLBACK_WEATHER[st.id] || { tempC: 20, humidity: 70, apparentC: 20, precipitation: 0, weatherCode: 1, windSpeed: 6 };
      const wmo = parseWmo(fb.weatherCode);
      const drying = getDryingAdvisory(fb.humidity, fb.weatherCode);
      weatherStore[st.id] = {
        station: st,
        tempC: fb.tempC,
        humidity: fb.humidity,
        apparentC: fb.apparentC,
        precipitation: fb.precipitation,
        weatherCode: fb.weatherCode,
        windSpeed: fb.windSpeed,
        wmo,
        drying,
        isFallback: true,
        updatedAt: new Date()
      };
    });
    lastUpdated = new Date();
    notifySubscribers();
  }

  async function fetchLiveWeather(force = false) {
    if (!force && loadCachedData()) {
      notifySubscribers();
      return weatherStore;
    }

    if (isFetching) return weatherStore;
    isFetching = true;

    try {
      const lats = STATIONS.map(s => s.lat).join(',');
      const lngs = STATIONS.map(s => s.lng).join(',');
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lngs}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=Africa%2FAddis_Ababa`;

      const resp = await fetch(url, { cache: 'no-cache' });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();

      const results = Array.isArray(data) ? data : [data];

      results.forEach((item, index) => {
        const st = STATIONS[index];
        if (!st || !item || !item.current) return;

        const cur = item.current;
        const wmo = parseWmo(cur.weather_code);
        const drying = getDryingAdvisory(cur.relative_humidity_2m, cur.weather_code);

        weatherStore[st.id] = {
          station: st,
          tempC: cur.temperature_2m,
          humidity: cur.relative_humidity_2m,
          apparentC: cur.apparent_temperature,
          precipitation: cur.precipitation,
          weatherCode: cur.weather_code,
          windSpeed: cur.wind_speed_10m,
          wmo,
          drying,
          elevation: item.elevation || null,
          isFallback: false,
          updatedAt: new Date()
        };
      });

      lastUpdated = new Date();

      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({
          timestamp: lastUpdated.getTime(),
          data: weatherStore
        }));
      } catch (err) {
        // quota ignore
      }

      notifySubscribers();
    } catch (err) {
      console.warn('MullegeWeather: Open-Meteo fetch failed or offline, loading authentic highland baseline', err);
      applyFallbackData();
    } finally {
      isFetching = false;
    }

    return weatherStore;
  }

  function getWeatherForStation(stationId) {
    return weatherStore[stationId] || null;
  }

  function getWeatherForRegion(regionId) {
    const st = STATIONS.find(s => s.regionId === regionId);
    if (!st) return null;
    return weatherStore[st.id] || null;
  }

  function toggleUnit() {
    currentUnit = currentUnit === 'C' ? 'F' : 'C';
    localStorage.setItem(UNIT_KEY, currentUnit);
    notifySubscribers();
    return currentUnit;
  }

  function setUnit(unit) {
    if (unit === 'C' || unit === 'F') {
      currentUnit = unit;
      localStorage.setItem(UNIT_KEY, currentUnit);
      notifySubscribers();
    }
  }

  function onUpdate(callback) {
    if (typeof callback === 'function') {
      subscribers.add(callback);
      // Immediate invoke if data already loaded
      if (Object.keys(weatherStore).length > 0) {
        callback(weatherStore, currentUnit, lastUpdated);
      }
    }
    return () => subscribers.delete(callback);
  }

  // Generate Inspector Panel Weather Block HTML
  function renderInspectorWeatherHtml(regionId) {
    const data = getWeatherForRegion(regionId);
    if (!data) {
      return `
        <div class="inspector-detail-section inspector-weather-section">
          <h4 class="inspector-section-lbl">🌦️ Live Station Weather & Microclimate</h4>
          <div class="inspector-weather-loading">
            <span class="weather-mini-spinner"></span>
            <span>Synchronizing Ethiopian Highlands Barometer...</span>
          </div>
        </div>
      `;
    }

    const { station, tempC, humidity, apparentC, precipitation, windSpeed, wmo, drying, isFallback } = data;
    const tempDisplay = formatTemp(tempC, currentUnit);
    const apparentDisplay = formatTemp(apparentC, currentUnit);
    const dualDisplay = formatTempDual(tempC);

    const isBita = station.id === 'st-bita';
    const highlightTag = isBita ? '<span class="bita-highlight-tag">🌿 Mullege Flagship Estate</span>' : '';

    return `
      <div class="inspector-detail-section inspector-weather-section" id="inspector-weather-box">
        <div class="inspector-weather-header">
          <div class="weather-header-left">
            <h4 class="inspector-section-lbl">🌦️ Real-Time Microclimate & Weather</h4>
            <span class="weather-station-name">${station.name}</span>
          </div>
          <div class="weather-header-right">
            ${highlightTag}
            <button type="button" class="weather-unit-toggle-btn" id="weather-unit-toggle" title="Toggle °C / °F">
              <span class="${currentUnit === 'C' ? 'active-unit' : ''}">°C</span>
              <span class="unit-divider">|</span>
              <span class="${currentUnit === 'F' ? 'active-unit' : ''}">°F</span>
            </button>
          </div>
        </div>

        <div class="inspector-weather-hero-row">
          <div class="weather-temp-block">
            <span class="weather-hero-icon" aria-hidden="true">${wmo.icon}</span>
            <div class="weather-temp-readout">
              <span class="temp-big-val">${tempDisplay}</span>
              <span class="temp-apparent-lbl">Feels like ${apparentDisplay}</span>
            </div>
          </div>
          <div class="weather-condition-pill-wrap">
            <div class="weather-wmo-pill">
              <span class="condition-dot"></span>
              <span class="condition-name">${wmo.label}</span>
            </div>
            <div class="weather-elevation-pill">⛰️ ${station.altitude}</div>
          </div>
        </div>

        <!-- 3-Metric Agronomy Grid -->
        <div class="weather-agronomy-metrics">
          <div class="agronomy-metric-cell">
            <span class="agro-lbl">💧 Humidity</span>
            <span class="agro-val">${humidity}%</span>
            <span class="agro-sub">${humidity > 70 ? 'Cloud Canopy' : 'Dry Evap'}</span>
          </div>
          <div class="agronomy-metric-cell">
            <span class="agro-lbl">💨 Wind Speed</span>
            <span class="agro-val">${windSpeed} km/h</span>
            <span class="agro-sub">Bed Aeration</span>
          </div>
          <div class="agronomy-metric-cell">
            <span class="agro-lbl">🌧️ Precipitation</span>
            <span class="agro-val">${precipitation.toFixed(1)} mm</span>
            <span class="agro-sub">Current Rain</span>
          </div>
        </div>

        <!-- Coffee Drying Advisory -->
        <div class="weather-drying-advisory status-${drying.status}">
          <span class="advisory-icon">${drying.icon}</span>
          <div class="advisory-content">
            <strong>Drying Advisory:</strong> ${drying.text}
          </div>
        </div>

        <!-- Terroir Microclimate Agronomic Impact -->
        <div class="weather-terroir-note">
          <p class="terroir-text"><strong>Microclimate Terroir:</strong> ${station.microclimateNote}</p>
          <p class="drying-text"><strong>Harvest Impact:</strong> ${station.dryingAdvice}</p>
        </div>

        <div class="weather-meta-footer">
          <span class="weather-live-indicator">
            <span class="live-pulse-dot"></span>
            ${isFallback ? 'Seasonal Highlands Model' : 'Live Open-Meteo Highlands Barometer'}
          </span>
          <button type="button" class="weather-refresh-btn" id="weather-refresh-btn" title="Refresh live weather">
            <span>🔄 Refresh</span>
          </button>
        </div>
      </div>
    `;
  }

  // Render Horizontal Stations Weather Ticker Bar
  function renderWeatherBar(containerEl) {
    if (!containerEl) return;

    let cardsHtml = '';
    STATIONS.forEach(st => {
      const data = weatherStore[st.id];
      const isBita = st.id === 'st-bita';
      const tempDisplay = data ? formatTemp(data.tempC, currentUnit) : '--';
      const icon = data ? data.wmo.icon : '🌤️';
      const conditionLabel = data ? data.wmo.label : 'Highland Sun';
      const humidity = data ? `${data.humidity}% RH` : '--';
      const dryingRating = data ? data.wmo.dryingRating : 'Raised Bed Drying';

      cardsHtml += `
        <div class="station-weather-card ${isBita ? 'is-bita-card' : ''}" 
             data-station-id="${st.id}" 
             data-region-id="${st.regionId}"
             role="button" 
             tabindex="0" 
             aria-label="Inspect ${st.name} current conditions: ${tempDisplay}, ${conditionLabel}">
          <div class="swc-top">
            <span class="swc-region-badge" style="border-color:${st.color}; color:${st.color};">
              ${st.icon} ${st.regionName}
            </span>
            ${isBita ? '<span class="swc-flagship-pill">⭐ Bita Estate</span>' : ''}
          </div>
          <div class="swc-name">${st.shortName}</div>
          <div class="swc-temp-row">
            <span class="swc-icon" aria-hidden="true">${icon}</span>
            <span class="swc-temp">${tempDisplay}</span>
          </div>
          <div class="swc-condition">${conditionLabel}</div>
          <div class="swc-footer-metrics">
            <span>💧 ${humidity}</span>
            <span>⛰️ ${st.altitude.split('–')[0].trim()}</span>
          </div>
          <div class="swc-drying-tag">
            <span>✨ ${dryingRating}</span>
          </div>
        </div>
      `;
    });

    const isAm = (window.I18n && window.I18n.getLanguage && window.I18n.getLanguage() === 'am') || 
                 (typeof localStorage !== 'undefined' && localStorage.getItem('mullege_lang') === 'am');

    const title = (window.I18n && window.I18n.t) ? window.I18n.t('weather_bar_title') : '🌦️ Coffee Origins Live Microclimate Barometer';
    const subtitle = (window.I18n && window.I18n.t) ? window.I18n.t('weather_bar_sub') : 'Real-time temperature, humidity & drying conditions at Bita Farm and regional mills';
    const syncText = (window.I18n && window.I18n.t) ? window.I18n.t('weather_sync_btn') : 'Sync';

    containerEl.innerHTML = `
      <div class="station-weather-bar-header">
        <div class="swb-title-group">
          <span class="swb-main-title">${title}</span>
          <span class="swb-sub-title">${subtitle}</span>
        </div>
        <div class="swb-actions">
          <button type="button" class="swb-unit-btn" id="swb-unit-toggle" title="Toggle temperature scale">
            <span class="${currentUnit === 'C' ? 'active' : ''}">°C</span>
            <span>/</span>
            <span class="${currentUnit === 'F' ? 'active' : ''}">°F</span>
          </button>
          <button type="button" class="swb-refresh-btn" id="swb-refresh-btn" title="Refresh real-time weather">
            <span class="refresh-icon">🔄</span>
            <span class="refresh-text">${syncText}</span>
          </button>
        </div>
      </div>
      <div class="station-weather-cards-scroll" id="station-weather-cards-scroll" role="region" aria-label="Coffee stations live weather cards">
        ${cardsHtml}
      </div>
    `;

    // Wire up events
    const unitBtn = containerEl.querySelector('#swb-unit-toggle');
    if (unitBtn) {
      unitBtn.addEventListener('click', () => {
        toggleUnit();
      });
    }

    const refreshBtn = containerEl.querySelector('#swb-refresh-btn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', async () => {
        refreshBtn.classList.add('spinning');
        await fetchLiveWeather(true);
        setTimeout(() => refreshBtn.classList.remove('spinning'), 650);
      });
    }

    // Clicking any station weather card selects that region on the map
    containerEl.querySelectorAll('.station-weather-card').forEach(card => {
      card.addEventListener('click', () => {
        const regionId = card.getAttribute('data-region-id');
        if (regionId && typeof window.selectMapRegion === 'function') {
          window.selectMapRegion(regionId, true);
        }
        highlightActiveWeatherCard(card.getAttribute('data-station-id'));
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
    });
  }

  function highlightActiveWeatherCard(stationId) {
    document.querySelectorAll('.station-weather-card').forEach(c => {
      c.classList.toggle('active', c.getAttribute('data-station-id') === stationId);
    });
  }

  function highlightActiveRegionCard(regionId) {
    document.querySelectorAll('.station-weather-card').forEach(c => {
      c.classList.toggle('active', c.getAttribute('data-region-id') === regionId);
    });
  }

  // Auto-init
  document.addEventListener('DOMContentLoaded', () => {
    fetchLiveWeather();
    const weatherBarContainer = document.getElementById('station-weather-bar');
    if (weatherBarContainer) {
      renderWeatherBar(weatherBarContainer);
      onUpdate(() => {
        renderWeatherBar(weatherBarContainer);
        const activePill = document.querySelector('.region-nav-pill.active');
        if (activePill) {
          highlightActiveRegionCard(activePill.getAttribute('data-region-id'));
        }
      });
    }

    // Listen to language change to re-render localized titles and station names
    window.addEventListener('mullege_lang_change', () => {
      if (weatherBarContainer) {
        renderWeatherBar(weatherBarContainer);
        const activePill = document.querySelector('.region-nav-pill.active');
        if (activePill) {
          highlightActiveRegionCard(activePill.getAttribute('data-region-id'));
        }
      }
    });
  });

  return {
    STATIONS,
    fetchLiveWeather,
    getWeatherForStation,
    getWeatherForRegion,
    formatTemp,
    formatTempDual,
    toggleUnit,
    setUnit,
    onUpdate,
    renderInspectorWeatherHtml,
    renderWeatherBar,
    highlightActiveRegionCard,
    highlightActiveWeatherCard,
    getUnit: () => currentUnit
  };
}));
