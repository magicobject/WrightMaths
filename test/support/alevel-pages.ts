// The hidden A-level book pilot (/courses/a-level/). Like the GCSE book (book-pages.ts) it is kept out of
// pages.ts: not in the nav, the sitemap or robots.txt, and not linked from any other page.
import type { BookPage } from './book-pages';

export const ALEVEL_HUB_PAGES: BookPage[] = [
  { path: '/courses/a-level/', titleContains: 'A-level Pure Maths, Years 1 and 2', heading: /^A-level Pure Maths, built from the ground up$/ },
  { path: '/courses/a-level/glossary.html', titleContains: 'Maths Glossary, Years 1 and 2', heading: /^The language of A-level pure maths$/ },
  { path: '/courses/a-level/how-to-use.html', titleContains: 'How to use this book', heading: /^How to use this book$/ },
  { path: '/courses/a-level/proofs.html', titleContains: 'Proofs index', heading: /^Proofs index$/ },
  { path: '/courses/a-level/mixed-trig-calculus.html', titleContains: 'Mixed problems: trigonometry and calculus', heading: /^Mixed problems: trigonometry and calculus$/ },
];

// Live topic pages are added here as each one is released (and only then: a page in this list must exist).
export const ALEVEL_TOPICS: BookPage[] = [
  { path: '/courses/a-level/indices-surds.html', titleContains: 'Indices and surds', heading: /^Indices and surds$/ },
  { path: '/courses/a-level/integration-basics.html', titleContains: 'Integration as reverse differentiation', heading: /^Integration as reverse differentiation$/ },
  { path: '/courses/a-level/differentiation-basics.html', titleContains: 'Differentiation from first principles', heading: /^Differentiation from first principles$/ },
  { path: '/courses/a-level/differentiation-applications.html', titleContains: 'Tangents, normals and stationary points', heading: /^Tangents, normals and stationary points$/ },
  { path: '/courses/a-level/quadratics.html', titleContains: 'Quadratics', heading: /^Quadratics$/ },
  { path: '/courses/a-level/straight-lines.html', titleContains: 'Straight lines', heading: /^Straight lines$/ },
  { path: '/courses/a-level/circles.html', titleContains: 'Circles', heading: /^Circles$/ },
  { path: '/courses/a-level/simultaneous.html', titleContains: 'Simultaneous equations', heading: /^Simultaneous equations$/ },
  { path: '/courses/a-level/inequalities.html', titleContains: 'Inequalities', heading: /^Inequalities$/ },
  { path: '/courses/a-level/vectors-2d.html', titleContains: 'Vectors in two dimensions', heading: /^Vectors in two dimensions$/ },
  { path: '/courses/a-level/trig-triangles.html', titleContains: 'Trigonometry in triangles', heading: /^Trigonometry in triangles$/ },
  { path: '/courses/a-level/trig-graphs.html', titleContains: 'Trigonometric graphs and exact values', heading: /^Trigonometric graphs and exact values$/ },
  { path: '/courses/a-level/trig-identities.html', titleContains: 'Trigonometric identities and equations', heading: /^Trigonometric identities and equations$/ },
  { path: '/courses/a-level/binomial-positive.html', titleContains: 'Binomial expansion', heading: /^Binomial expansion \(positive whole-number powers\)$/ },
  { path: '/courses/a-level/proof-methods.html', titleContains: 'Proof: direct, exhaustion, counterexample', heading: /^Proof: direct, exhaustion, counterexample$/ },
  { path: '/courses/a-level/polynomials.html', titleContains: 'Polynomials and the factor theorem', heading: /^Polynomials and the factor theorem$/ },
  { path: '/courses/a-level/graphs-polynomials.html', titleContains: 'Graphs of polynomials and reciprocals', heading: /^Graphs of polynomials and reciprocals$/ },
  { path: '/courses/a-level/graph-transformations.html', titleContains: 'Transformations of graphs', heading: /^Transformations of graphs$/ },
  { path: '/courses/a-level/exponentials-logs.html', titleContains: 'Exponentials and logarithms', heading: /^Exponentials and logarithms$/ },
  { path: '/courses/a-level/definite-integrals.html', titleContains: 'Definite integrals and area', heading: /^Definite integrals and area$/ },
  { path: '/courses/a-level/exp-modelling.html', titleContains: 'Exponential modelling', heading: /^Exponential modelling$/ },
  { path: '/courses/a-level/algebraic-fractions.html', titleContains: 'Algebraic fractions and partial fractions', heading: /^Algebraic fractions and partial fractions$/ },
  { path: '/courses/a-level/functions.html', titleContains: 'Functions', heading: /^Functions$/ },
  { path: '/courses/a-level/radians.html', titleContains: 'Radians, arcs and sectors', heading: /^Radians, arcs and sectors$/ },
  { path: '/courses/a-level/proof-contradiction.html', titleContains: 'Proof by contradiction', heading: /^Proof by contradiction$/ },
  { path: '/courses/a-level/trapezium-rule.html', titleContains: 'The trapezium rule', heading: /^The trapezium rule$/ },
  { path: '/courses/a-level/area-between-curves.html', titleContains: 'Area between curves and integration as a limit', heading: /^Area between curves and integration as a limit$/ },
  { path: '/courses/a-level/vectors-3d.html', titleContains: 'Vectors in three dimensions', heading: /^Vectors in three dimensions$/ },
  { path: '/courses/a-level/series-arithmetic.html', titleContains: 'Arithmetic sequences and series', heading: /^Arithmetic sequences and series$/ },
  { path: '/courses/a-level/modulus.html', titleContains: 'The modulus function', heading: /^The modulus function$/ },
  { path: '/courses/a-level/trig-reciprocal-inverse.html', titleContains: 'Reciprocal and inverse trigonometric functions', heading: /^Reciprocal and inverse trigonometric functions$/ },
  { path: '/courses/a-level/roots-change-of-sign.html', titleContains: 'Locating roots', heading: /^Locating roots$/ },
  { path: '/courses/a-level/sequences.html', titleContains: 'Sequences and recurrence relations', heading: /^Sequences and recurrence relations$/ },
  { path: '/courses/a-level/trig-compound.html', titleContains: 'Addition formulae, double angles and the R-form', heading: /^Addition formulae, double angles and the R-form$/ },
  { path: '/courses/a-level/series-geometric.html', titleContains: 'Geometric sequences and series', heading: /^Geometric sequences and series$/ },
  { path: '/courses/a-level/binomial-general.html', titleContains: 'Binomial expansion', heading: /^Binomial expansion \(fractional and negative powers\)$/ },
  { path: '/courses/a-level/differentiation-standard.html', titleContains: 'Differentiating standard functions', heading: /^Differentiating standard functions$/ },
  { path: '/courses/a-level/integration-standard.html', titleContains: 'Integrating standard functions', heading: /^Integrating standard functions$/ },
  { path: '/courses/a-level/integration-substitution.html', titleContains: 'Integration by substitution', heading: /^Integration by substitution$/ },
  { path: '/courses/a-level/parametric.html', titleContains: 'Parametric equations', heading: /^Parametric equations$/ },
  { path: '/courses/a-level/iteration.html', titleContains: 'Iterative methods and Newton', heading: /^Iterative methods and Newton.Raphson$/ },
  { path: '/courses/a-level/differentiation-rules.html', titleContains: 'The chain, product, quotient and inverse rules', heading: /^The chain, product, quotient and inverse rules$/ },
  { path: '/courses/a-level/integration-fractions.html', titleContains: 'Integrating with partial fractions', heading: /^Integrating with partial fractions$/ },
  { path: '/courses/a-level/differential-equations.html', titleContains: 'First-order differential equations', heading: /^First-order differential equations$/ },
  { path: '/courses/a-level/curve-sketching.html', titleContains: 'Convexity and points of inflection', heading: /^Convexity and points of inflection$/ },
  { path: '/courses/a-level/differentiation-implicit-param.html', titleContains: 'Implicit and parametric differentiation', heading: /^Implicit and parametric differentiation$/ },
  { path: '/courses/a-level/integration-parts.html', titleContains: 'Integration by parts', heading: /^Integration by parts$/ },
];

export const ALEVEL_PAGES: BookPage[] = [...ALEVEL_HUB_PAGES, ...ALEVEL_TOPICS];
