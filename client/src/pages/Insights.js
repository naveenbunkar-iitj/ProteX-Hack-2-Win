import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

const Insights = () => {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/insights')
      .then((response) => setInsights(response.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p>Generating personalized insights...</p>;
  }

  return (
    <section className="card">
      <h2>AI Insights</h2>
      <p>{insights?.advice || 'No advice available right now.'}</p>

      {insights?.analytics && (
        <div className="insights-grid">
          <div>
            <h3>Risk Alert</h3>
            <p>{insights.analytics.riskAlert}</p>
          </div>
          <div>
            <h3>Savings Prediction</h3>
            <p>
              Estimated monthly savings: ${insights.analytics.savingsPrediction.projectedMonthlySavings} (
              {insights.analytics.savingsPrediction.confidence} confidence)
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Insights;
