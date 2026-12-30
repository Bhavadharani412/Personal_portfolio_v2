# Adaptive Skill Gap Predictor

## Overview

Adaptive Skill Gap Predictor is an end-to-end machine learning system and decision-support web platform built to accelerate post-recruitment employee onboarding through personalized, role-specific competency gap analysis and adaptive learning paths.

## Problem

Conventional static training catalogs fail to accelerate post-recruitment employee onboarding, lacking personalized, role-specific competency gap analysis and adaptive learning paths.

## Solution & Architecture

Models occupational domains as heterogeneous knowledge graphs using the ESCO taxonomy and NetworkX. Combines graph embeddings (Node2Vec, TransE, GraphSAGE in PyTorch) with a contextual bandit recommendation engine (LinUCB and Thompson Sampling with Sherman-Morrison updates) to optimize readiness efficiency per learning hour, paired with a React + TypeScript + FastAPI dashboard supporting human-in-the-loop managerial overrides.

## Technologies

- Python, FastAPI, SQLite
- PyTorch, NetworkX, XGBoost, LightGBM
- Node2Vec, TransE, GraphSAGE (64-D feature fusion)
- Contextual Bandits (LinUCB, Thompson Sampling)
- React, TypeScript, Vite

## Key Results

- Contextual Bandit (LinUCB) reduces mean learning hours by 13.4 hours compared to a static baseline.
- GraphSAGE feature fusion achieves a 0.9802 F1 score on competency prediction.

## Links

- GitHub: https://github.com/Bhavadharani412/Adaptive-Skill-Gap-Predictor
