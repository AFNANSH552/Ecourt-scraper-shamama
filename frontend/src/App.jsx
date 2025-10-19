import React, { useState, useEffect } from 'react';
import { Calendar, Download, Search, AlertCircle, CheckCircle, Loader2, Building2, MapPin, Scale } from 'lucide-react';

const API_BASE = 'http://localhost:5000/api';

export default function ECourtsScraper() {
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [complexes, setComplexes] = useState([]);
  const [courts, setCourts] = useState([]);
  
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedComplex, setSelectedComplex] = useState('');
  const [selectedCourt, setSelectedCourt] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  
  const [loading, setLoading] = useState({});
  const [causeList, setCauseList] = useState(null);
  const [allCourtsList, setAllCourtsList] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [mode, setMode] = useState('single'); // 'single' or 'all'

  useEffect(() => {
    fetchStates();
  }, []);

  const fetchStates = async () => {
    setLoading(prev => ({ ...prev, states: true }));
    try {
      const res = await fetch(`${API_BASE}/states`);
      const data = await res.json();
      if (data.states) setStates(data.states);
    } catch (err) {
      setError('Failed to load states');
    }
    setLoading(prev => ({ ...prev, states: false }));
  };

  const fetchDistricts = async (stateCode) => {
    setLoading(prev => ({ ...prev, districts: true }));
    setDistricts([]);
    setComplexes([]);
    setCourts([]);
    try {
      const res = await fetch(`${API_BASE}/districts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state_code: stateCode })
      });
      const data = await res.json();
      if (data.districts) setDistricts(data.districts);
    } catch (err) {
      setError('Failed to load districts');
    }
    setLoading(prev => ({ ...prev, districts: false }));
  };

  const fetchComplexes = async (stateCode, districtCode) => {
    setLoading(prev => ({ ...prev, complexes: true }));
    setComplexes([]);
    setCourts([]);
    try {
      const res = await fetch(`${API_BASE}/court-complexes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state_code: stateCode, district_code: districtCode })
      });
      const data = await res.json();
      if (data.complexes) setComplexes(data.complexes);
    } catch (err) {
      setError('Failed to load court complexes');
    }
    setLoading(prev => ({ ...prev, complexes: false }));
  };

  const fetchCourts = async (stateCode, districtCode, complexCode) => {
    setLoading(prev => ({ ...prev, courts: true }));
    setCourts([]);
    try {
      const res = await fetch(`${API_BASE}/courts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state_code: stateCode,
          district_code: districtCode,
          complex_code: complexCode
        })
      });
      const data = await res.json();
      if (data.courts) setCourts(data.courts);
    } catch (err) {
      setError('Failed to load courts');
    }
    setLoading(prev => ({ ...prev, courts: false }));
  };

  const fetchCauseList = async () => {
    if (!selectedState || !selectedDistrict || !selectedComplex || !selectedCourt || !selectedDate) {
      setError('Please fill all fields');
      return;
    }

    setLoading(prev => ({ ...prev, causeList: true }));
    setError('');
    setCauseList(null);
    
    try {
      const res = await fetch(`${API_BASE}/cause-list`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state_code: selectedState,
          district_code: selectedDistrict,
          complex_code: selectedComplex,
          court_code: selectedCourt,
          date: selectedDate
        })
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setCauseList(data);
        setSuccess('Cause list fetched successfully!');
      }
    } catch (err) {
      setError('Failed to fetch cause list');
    }
    setLoading(prev => ({ ...prev, causeList: false }));
  };

  const fetchAllCourtsCauseList = async () => {
    if (!selectedState || !selectedDistrict || !selectedComplex || !selectedDate) {
      setError('Please select state, district, court complex and date');
      return;
    }

    setLoading(prev => ({ ...prev, allCourts: true }));
    setError('');
    setAllCourtsList(null);
    
    try {
      const res = await fetch(`${API_BASE}/all-courts-cause-list`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state_code: selectedState,
          district_code: selectedDistrict,
          complex_code: selectedComplex,
          date: selectedDate
        })
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setAllCourtsList(data);
        setSuccess('All cause lists fetched successfully!');
      }
    } catch (err) {
      setError('Failed to fetch cause lists');
    }
    setLoading(prev => ({ ...prev, allCourts: false }));
  };

  const downloadPDF = async (courtData, courtName) => {
    setLoading(prev => ({ ...prev, pdf: true }));
    try {
      const res = await fetch(`${API_BASE}/cause-list-pdf`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cause_list: courtData,
          court_name: courtName,
          date: selectedDate
        })
      });
      
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cause_list_${courtName}_${selectedDate}.pdf`;
      a.click();
      setSuccess('PDF downloaded successfully!');
    } catch (err) {
      setError('Failed to download PDF');
    }
    setLoading(prev => ({ ...prev, pdf: false }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 border border-indigo-100">
          <div className="flex items-center gap-4 mb-2">
            <div className="bg-indigo-600 p-3 rounded-xl">
              <Scale className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                eCourts India Scraper
              </h1>
              <p className="text-gray-600 mt-1">Fetch real-time cause lists from Indian courts</p>
            </div>
          </div>
        </div>

        {/* Mode Selection */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6 border border-indigo-100">
          <div className="flex gap-4">
            <button
              onClick={() => setMode('single')}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                mode === 'single'
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Single Court
            </button>
            <button
              onClick={() => setMode('all')}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                mode === 'all'
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All Courts in Complex
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 border border-indigo-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Select Court Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* State */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <MapPin className="w-4 h-4 text-indigo-600" />
                State
              </label>
              <select
                value={selectedState}
                onChange={(e) => {
                  setSelectedState(e.target.value);
                  setSelectedDistrict('');
                  setSelectedComplex('');
                  setSelectedCourt('');
                  if (e.target.value) fetchDistricts(e.target.value);
                }}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                disabled={loading.states}
              >
                <option value="">Select State</option>
                {states.map(s => (
                  <option key={s.code} value={s.code}>{s.name}</option>
                ))}
              </select>
            </div>

            {/* District */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Building2 className="w-4 h-4 text-indigo-600" />
                District
              </label>
              <select
                value={selectedDistrict}
                onChange={(e) => {
                  setSelectedDistrict(e.target.value);
                  setSelectedComplex('');
                  setSelectedCourt('');
                  if (e.target.value) fetchComplexes(selectedState, e.target.value);
                }}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                disabled={!selectedState || loading.districts}
              >
                <option value="">Select District</option>
                {districts.map(d => (
                  <option key={d.code} value={d.code}>{d.name}</option>
                ))}
              </select>
            </div>

            {/* Court Complex */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Building2 className="w-4 h-4 text-indigo-600" />
                Court Complex
              </label>
              <select
                value={selectedComplex}
                onChange={(e) => {
                  setSelectedComplex(e.target.value);
                  setSelectedCourt('');
                  if (e.target.value && mode === 'single') {
                    fetchCourts(selectedState, selectedDistrict, e.target.value);
                  }
                }}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                disabled={!selectedDistrict || loading.complexes}
              >
                <option value="">Select Court Complex</option>
                {complexes.map(c => (
                  <option key={c.code} value={c.code}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Court (only in single mode) */}
            {mode === 'single' && (
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <Scale className="w-4 h-4 text-indigo-600" />
                  Court
                </label>
                <select
                  value={selectedCourt}
                  onChange={(e) => setSelectedCourt(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  disabled={!selectedComplex || loading.courts}
                >
                  <option value="">Select Court</option>
                  {courts.map(c => (
                    <option key={c.code} value={c.code}>{c.name}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Date */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Calendar className="w-4 h-4 text-indigo-600" />
                Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Fetch Button */}
          <button
            onClick={mode === 'single' ? fetchCauseList : fetchAllCourtsCauseList}
            disabled={loading.causeList || loading.allCourts}
            className="mt-6 w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {(loading.causeList || loading.allCourts) ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Fetching...
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                Fetch Cause List
              </>
            )}
          </button>
        </div>

        {/* Alerts */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <span className="text-red-800">{error}</span>
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-green-800">{success}</span>
          </div>
        )}

        {/* Single Court Results */}
        {mode === 'single' && causeList && (
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-indigo-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Cause List Results</h2>
                <p className="text-gray-600 mt-1">
                  Date: {causeList.date} • Total Cases: {causeList.total_cases}
                </p>
              </div>
              <button
                onClick={() => downloadPDF(causeList.cause_list, courts.find(c => c.code === selectedCourt)?.name || 'Court')}
                disabled={loading.pdf}
                className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center gap-2"
              >
                {loading.pdf ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Download className="w-5 h-5" />
                )}
                Download PDF
              </button>
            </div>

            {causeList.total_cases === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No cases listed for this date
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-indigo-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Sr. No.</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Case Number</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Case Type</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Petitioner</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Respondent</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {causeList.cause_list.map((caseItem, idx) => (
                      <tr key={idx} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 text-sm text-gray-600">{idx + 1}</td>
                        <td className="px-4 py-3 text-sm font-medium text-gray-800">
                          {caseItem.case_number || 'N/A'}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {caseItem.case_type || 'N/A'}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {caseItem.petitioner || 'N/A'}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {caseItem.respondent || 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* All Courts Results */}
        {mode === 'all' && allCourtsList && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-indigo-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">All Courts Cause Lists</h2>
              <p className="text-gray-600">
                Date: {allCourtsList.date} • Total Courts: {allCourtsList.total_courts}
              </p>
            </div>

            {allCourtsList.courts.map((court, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-xl p-8 border border-indigo-100">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{court.court_name}</h3>
                    <p className="text-gray-600 mt-1">Total Cases: {court.total_cases}</p>
                  </div>
                  {court.total_cases > 0 && (
                    <button
                      onClick={() => downloadPDF(court.cause_list, court.court_name)}
                      disabled={loading.pdf}
                      className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center gap-2"
                    >
                      {loading.pdf ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Download className="w-5 h-5" />
                      )}
                      Download PDF
                    </button>
                  )}
                </div>

                {court.total_cases === 0 ? (
                  <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-xl">
                    No cases listed for this date
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-indigo-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Sr. No.</th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Case Number</th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Case Type</th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Petitioner</th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Respondent</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {court.cause_list.map((caseItem, caseIdx) => (
                          <tr key={caseIdx} className="hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-3 text-sm text-gray-600">{caseIdx + 1}</td>
                            <td className="px-4 py-3 text-sm font-medium text-gray-800">
                              {caseItem.case_number || 'N/A'}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-600">
                              {caseItem.case_type || 'N/A'}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-600">
                              {caseItem.petitioner || 'N/A'}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-600">
                              {caseItem.respondent || 'N/A'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}