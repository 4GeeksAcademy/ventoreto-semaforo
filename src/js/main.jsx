import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {AppSema} from './components/AppSema'
import './components/index.css'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppSema />
  </StrictMode>,
)


