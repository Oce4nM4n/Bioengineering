/* 02-squares-fit-calculator.js — least-squares fit of a screening model. */
(function (root) {
  'use strict';
  var BIO = root.BIO;

  BIO.calculators.register({
    id: 'least-squares-fit-calculator',
    name: 'Least-squares fit of a screening model',
    topic: 'ML Foundations and Methods',
    topicIds: ['ml-foundations-and-methods', 'model-training-and-validation'],
    description:
      'Fits the least-squares line to labelled screening data and reports its prediction error. Give the summary statistics of the labelled (x, y) pairs — the two means, the spread of the features, the covariance sum, the spread of the target and the sample count — and the calculator chains the fit: slope, intercept, prediction, SSE, RMSE. Exam mapping: E8 (AI contains ML contains DL) and E11 (supervised vs unsupervised vs reinforcement learning) — least squares is classical supervised learning under the ML umbrella; the exam asks about taxonomy and paradigms, not about fitting a line.',
    variables: {
      x_bar: { label: 'Mean feature score', unit: '', display: '', symbol: 'x̄', desc: 'Mean of the feature x over the labelled samples (a dimensionless 0–1 normalised score).' },
      y_bar: { label: 'Mean target score', unit: '', display: '', symbol: 'ȳ', desc: 'Mean of the measured target y over the same samples.' },
      x_q: { label: 'Feature score to predict at', unit: '', display: '', symbol: 'x_q', desc: 'The feature value at which the prediction y_hat is wanted.' },
      Sxx: { label: 'Spread of the features', unit: '', display: '', symbol: 'Sxx', desc: 'Sum of (x_i − x̄)² over the samples. If this is 0 the features have no spread and the slope is undefined.' },
      Sxy: { label: 'Feature–target covariance sum', unit: '', display: '', symbol: 'Sxy', desc: 'Sum of (x_i − x̄)(y_i − ȳ). Negative means the target falls as the feature rises.' },
      Syy: { label: 'Spread of the target', unit: '', display: '', symbol: 'Syy', desc: 'Sum of (y_i − ȳ)²: the total variance of the target, i.e. the SSE of a model that just predicts the mean.' },
      n: { label: 'Number of labelled samples', unit: '', display: '', symbol: 'n', desc: 'How many labelled (x, y) pairs went into the fit. At least 2 are needed.', integer: true, min: 2, positive: true },
      beta_1: { label: 'Slope', unit: '', display: '', symbol: 'β₁', desc: 'Change in the predicted target per unit of the feature.' },
      beta_0: { label: 'Intercept', unit: '', display: '', symbol: 'β₀', desc: 'Predicted target when the feature is zero.' },
      y_hat: { label: 'Prediction', unit: '', display: '', symbol: 'ŷ', desc: 'The fitted value of the target at x_q.' },
      SSE: { label: 'Residual sum of squares', unit: '', display: '', symbol: 'SSE', desc: 'Total squared error of the fit over the training samples.', min: 0 },
      RMSE: { label: 'Root mean squared error', unit: '', display: '', symbol: 'RMSE', desc: 'SSE per sample, square-rooted: the typical size of one residual, in target-score units.', min: 0 }
    },
    constants: {},
    equations: [
      { expr: 'beta_1 = Sxy/Sxx', label: 'Slope', note: 'β₁ = Σ(x_i − x̄)(y_i − ȳ) / Σ(x_i − x̄)²' },
      { expr: 'beta_0 = y_bar - beta_1*x_bar', label: 'Intercept', note: 'β₀ = ȳ − β₁ x̄' },
      { expr: 'y_hat = beta_0 + beta_1*x_q', label: 'Prediction', note: 'ŷ = β₀ + β₁ x' },
      { expr: 'SSE = Syy - beta_1^2*Sxx', label: 'Residual sum of squares', note: 'SSE = Σ(y_i − ŷ_i)² = Σ(y_i − ȳ)² − β₁² Σ(x_i − x̄)² (an identity for the least-squares line)' },
      { expr: 'RMSE = sqrt(SSE/n)', label: 'Root mean squared error', note: 'RMSE = √(SSE / n)' }
    ],
    defaultTarget: 'beta_1',
    examples: [
      {
        title: 'Four-point screen: the slope of a normalised score',
        inputs: { x_bar: 0.3, y_bar: 0.425, x_q: 0.5, Sxx: 0.2, Sxy: 0.21, Syy: 0.2275, n: 4 },
        target: 'beta_1',
        note: 'The labelled pairs (0.00, 0.10), (0.20, 0.30), (0.40, 0.60), (0.60, 0.70) summarised here. The fitted slope is 1.05 and the intercept 0.11.'
      },
      {
        title: 'Five-point screen: predict at x = 0.60',
        inputs: { x_bar: 0.5, y_bar: 0.44, x_q: 0.6, Sxx: 0.625, Sxy: 0.3, Syy: 0.147, n: 5 },
        target: 'y_hat',
        note: 'The pairs (0.00, 0.20), (0.25, 0.35), (0.50, 0.40), (0.75, 0.55), (1.00, 0.70): a weaker slope of 0.48 predicts 0.488 at x = 0.60.'
      },
      {
        title: 'Noisy screen: a negative slope and a poor fit',
        inputs: { x_bar: 0.4, y_bar: 0.52, x_q: 0.4, Sxx: 0.4, Sxy: -0.13, Syy: 0.273, n: 5 },
        target: 'RMSE',
        note: 'The pairs (0.00, 0.90), (0.20, 0.30), (0.40, 0.55), (0.60, 0.25), (0.80, 0.60). The slope is −0.325 and RMSE ≈ 0.215, as large as the spread of the target itself, so the line carries no information.'
      }
    ],
    notes:
      '<p><strong>Why this formula is right.</strong> Least squares picks the line that makes the sum of squared residuals \\(\\mathrm{SSE} = \\sum_i (y_i - \\hat{y}_i)^2\\) smallest. Differentiating SSE with respect to the slope and setting the result to zero gives the normal equation \\(\\sum_i (x_i - \\bar{x})(y_i - \\hat{y}_i) = 0\\); together with the fact that the residuals of a least-squares line sum to zero, this yields \\(\\beta_1 = S_{xy}/S_{xx}\\) and \\(\\beta_0 = \\bar{y} - \\beta_1 \\bar{x}\\). Every quantity here is a dimensionless normalised score.</p>' +
      '<p><strong>The arithmetic for the example.</strong> The four labelled pairs (0.00, 0.10), (0.20, 0.30), (0.40, 0.60) and (0.60, 0.70) give \\(\\bar{x} = 0.30\\), \\(\\bar{y} = 0.425\\), \\(S_{xx} = 0.09 + 0.01 + 0.01 + 0.09 = 0.20\\), \\(S_{xy} = 0.0975 + 0.0125 + 0.0175 + 0.0825 = 0.21\\) and \\(S_{yy} = 0.1056 + 0.0156 + 0.0306 + 0.0756 = 0.2275\\). Hence \\(\\beta_1 = 0.21/0.20 = 1.05\\), \\(\\beta_0 = 0.425 - 1.05 \\times 0.30 = 0.11\\), \\(\\hat{y}(0.50) = 0.11 + 1.05 \\times 0.50 = 0.635\\), \\(\\mathrm{SSE} = 0.2275 - 1.05^2 \\times 0.20 = 0.0070\\) and \\(\\mathrm{RMSE} = \\sqrt{0.0070/4} = 0.042\\).</p>' +
      '<p><strong>Where the model stops being true.</strong> If the features have no spread (\\(S_{xx} = 0\\): every \\(x_i\\) identical) no line can be fitted and the slope is undefined; fewer than two labelled samples leave no degrees of freedom. The shortcut \\(\\mathrm{SSE} = S_{yy} - \\beta_1^2 S_{xx}\\) is an identity only for the least-squares line, and it feeds on the spread of both variables, so a noisy or nearly constant feature inflates the error. The fit is a straight line, so a saturating, threshold-like or quadratic screen response shows up as a large RMSE. Finally, the error reported is the <em>in-sample</em> (training) error: with \\(n-2\\) degrees of freedom it flatters the model, so compare it with the spread of the target (\\(S_{yy}/n\\)) before believing that the screen predicts anything.</p>'
  });
})(typeof window !== 'undefined' ? window : globalThis);
