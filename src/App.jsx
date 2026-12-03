import './App.css'
import { Sidebar, Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import {AlertIcon, FeedPersonIcon} from '@primer/octicons-react'

function App() {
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
            <div className="tab">
              <button className="tablinks active">Elsa, Sairauspoissaolo</button>
              <button className="tablinks">Milla, Aikatauluvaroitus</button>
            </div>
          <div className="app-content-inner">
            <div className="app-content-left">
              <div className="tabcontent">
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

              <p></p>
            </div>
            <div className="app-content-right">
              <div className="tabcontent">
                <h2>Vaikututetut tehtävät</h2>
                <div className="profile-card">
                  <div className="profile-card-header">
                    <div style={{ fontWeight: 'bold' }}>Siivous Kohde A</div>
                  </div>
                  <div className="profile-card">
                    <div className="profile-card-header">
                      <FeedPersonIcon size={16} style={{ marginRight: '8px' }} />
                      <div style={{ fontWeight: 'bold' }}>Mikko Meikäläinen</div>
                    </div>
                <div style={{ textAlign: 'left' }}>Sairauspoissaolo</div>
              </div>
                </div>
              </div>
              <h2>Korvaavat työntekijät</h2>
              
            </div>
          </div>
        </div>

      </main>
    </div>
  )
}

export default App
