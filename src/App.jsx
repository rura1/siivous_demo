import './App.css'
import { useState } from 'react'
import { Sidebar, Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import {AlertIcon, FeedPersonIcon} from '@primer/octicons-react'

function App() {
  const [activeTab, setActiveTab] = useState('elsa')

  return (
    <div className="app-layout">
      <Sidebar className="sidebar" backgroundColor="var(--code-bg)" width="240px">
        <Menu
          menuItemStyles={{
            button: ({ active }) =>
              active
                ? {
                    backgroundColor: '#dc2626',
                    backgroundOpacity: 0.8,
                    color: '#fff',
                    '&:hover': { backgroundColor: '#b91c1c' },
                  }
                : undefined,
          }}
        >
          <div className="sidebar_menu_topmargin" />
          <div className="sidebar_menu_divider" />
          <p className='sidebar_menu_title'>Työtila</p>
          <MenuItem> Yleiskatsaus </MenuItem>
          <MenuItem> Päivän työvuorot </MenuItem>
          <MenuItem> Työntekijät </MenuItem>
          <MenuItem> Kohteet </MenuItem>
          <MenuItem> Siivoustyöt </MenuItem>
          <div className="sidebar_menu_divider" />
          <p className='sidebar_menu_title'>Työnjohto</p>
          <MenuItem active> <AlertIcon /> Poikkeamat </MenuItem>
          <MenuItem> Käytettävyys </MenuItem>
          <MenuItem> Raportit </MenuItem>
          <div className="sidebar_menu_divider" />
        </Menu>
      </Sidebar>
      <main className="app-main">
        <header className="topbar">
          <div className="topbar__mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          Demo
        </header>

        <div className="app-content">
          {/* divide main content area into two sections, left and right */}
          <h2>Poikkeamat</h2>
            <div className="tab" role="tablist" aria-label="Poikkeamat">
              <button
                className={`tablinks${activeTab === 'elsa' ? ' active' : ''}`}
                type="button"
                role="tab"
                aria-selected={activeTab === 'elsa'}
                onClick={() => setActiveTab('elsa')}
              >
                Elsa, Sairauspoissaolo
              </button>
              <button
                className={`tablinks${activeTab === 'milla' ? ' active' : ''}`}
                type="button"
                role="tab"
                aria-selected={activeTab === 'milla'}
                onClick={() => setActiveTab('milla')}
              >
                Milla, Aikatauluvaroitus
              </button>
            </div>
          <div
            className={`tabcontent elsa-tab${activeTab === 'elsa' ? ' active' : ''}`}
            role="tabpanel"
            aria-label="Elsa, Sairauspoissaolo"
          >
            <div className="app-content-inner">
              <div className="app-content-left">
                <h3>Elsa, Sairauspoissaolo</h3>
                {/* create a profile card for Elsa with a profile picture, name, and a short description */}
                <div className="profile-card">
                  <div className="profile-card-header">
                    <FeedPersonIcon size={16} style={{ marginRight: '8px' }} />
                    <div style={{ fontWeight: 'bold' }}>Elsa Virtanen</div>
                  </div>
                  <div style={{ textAlign: 'left' }}>Sairauspoissaolo</div>
                </div>
                <div style={{ fontWeight: 'bold' }}>Kuvaus</div>
                <p>Työntekijä Elsa on ilmoittanut sairauspoissaolosta. Tarkista hänen aikataulunsa ja tee tarvittavat muutokset.</p>
              </div>
              <div className="app-content-right">
                <h2>Vaikutetut tehtävät</h2>
                <div className="profile-card">
                  <div className="profile-card-header">
                    <div style={{ fontWeight: 'bold' }}>Siivous Kohde A</div>
                  </div>
                  <h2>Korvaavat työntekijät</h2>
                  <div className="profile-card" aria-label="Mikko">
                    <div className="profile-card-header">
                      <FeedPersonIcon size={16} style={{ marginRight: '8px' }} />
                      <div style={{ fontWeight: 'bold' }}>Mikko Meikäläinen</div>
                    </div>
                    <div className="profile-card-actions">
                      <button className="profile-card-button">Hyväksy siirto</button>
                      <button className="profile-card-button">Hylkää siirto</button>
                    </div>
                  </div>
                  <div className="profile-card" aria-label="Sanni">
                    <div className="profile-card-header">
                      <FeedPersonIcon size={16} style={{ marginRight: '8px' }} />
                      <div style={{ fontWeight: 'bold' }}>Sanni Korhonen</div>
                    </div>
                    <div className="profile-card-actions">
                      <button className="profile-card-button">Hyväksy siirto</button>
                      <button className="profile-card-button">Hylkää siirto</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={`tabcontent milla-tab${activeTab === 'milla' ? ' active' : ''}`}
            role="tabpanel">
              <div className="app-content-inner">
                <div className="app-content-left">
                  <h3>Milla, Aikatauluvaroitus</h3>
                  <div className="profile-card">
                    <div className="profile-card-header">
                      <FeedPersonIcon size={16} style={{ marginRight: '8px' }} />
                      <div style={{ fontWeight: 'bold' }}>Milla Nieminen</div>
                    </div>
                    <div style={{ textAlign: 'left' }}>Aikatauluvaroitus</div>
                  </div>
                  <div style={{ fontWeight: 'bold' }}>Kuvaus</div>
                  <p>Työntekijä Milla on ilmoittanut aikatauluvaroituksista. Tarkista hänen aikataulunsa ja tee tarvittavat muutokset.</p>
                </div>
                <div className="app-content-right">
                  <h2>Vaikutetut tehtävät</h2>
                  <div className="profile-card">
                    <div className="profile-card-header">
                      <div style={{ fontWeight: 'bold' }}>Siivous Kohde B</div>
                    </div>
                    <h2>Korvaavat työntekijät</h2>
                    <div className="profile-card" aria-label="Mikko">
                      <div className="profile-card-header">
                        <FeedPersonIcon size={16} style={{ marginRight: '8px' }} />
                        <div style={{ fontWeight: 'bold' }}>Mikko Meikäläinen</div>
                      </div>
                      <div className="profile-card-actions">
                        <button className="profile-card-button">Hyväksy siirto</button>
                        <button className="profile-card-button">Hylkää siirto</button>
                      </div>
                    </div>
                    <div className="profile-card" aria-label="Emilia">
                      <div className="profile-card-header">
                        <FeedPersonIcon size={16} style={{ marginRight: '8px' }} />
                        <div style={{ fontWeight: 'bold' }}>Emilia Laine</div>
                      </div>
                      <div className="profile-card-actions">
                        <button className="profile-card-button">Hyväksy siirto</button>
                        <button className="profile-card-button">Hylkää siirto</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

        </div>

      </main>
    </div>
  )
}

export default App
