import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Activity from './pages/Activity'
import AllWork from './pages/AllWork'
import Detail from './pages/Detail'
import { AddListing, Offer, RequestSomething, WhoAreYou } from './pages/Forms'
import Home from './pages/Home'
import Listings from './pages/Listings'
import { About, NotFound, Search } from './pages/Misc'
import Notifications from './pages/Notifications'
import Profile from './pages/Profile'
import Services from './pages/Services'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="search" element={<Search />} />
        <Route path="work" element={<AllWork />} />
        <Route path="work/list" element={<Listings kind="work" />} />
        <Route path="work/:id" element={<Detail kind="work" />} />
        <Route path="materials" element={<Listings kind="materials" />} />
        <Route path="materials/:id" element={<Detail kind="materials" />} />
        <Route path="machinery" element={<Listings kind="machinery" />} />
        <Route path="machinery/:id" element={<Detail kind="machinery" />} />
        <Route path="requests" element={<Listings kind="requests" />} />
        <Route path="requests/:id" element={<Detail kind="requests" />} />
        <Route path="services" element={<Services kind="services" />} />
        <Route path="material-vendors" element={<Services kind="material-vendors" />} />
        <Route path="machinery-vendors" element={<Services kind="machinery-vendors" />} />
        <Route path="provider" element={<Profile />} />
        <Route path="profile" element={<Profile own />} />
        <Route path="who-are-you" element={<WhoAreYou />} />
        <Route path="offer" element={<Offer />} />
        <Route path="offer/work" element={<AddListing kind="work" />} />
        <Route path="offer/material" element={<AddListing kind="material" />} />
        <Route path="offer/machinery" element={<AddListing kind="machinery" />} />
        <Route path="request" element={<RequestSomething />} />
        <Route path="activity" element={<Activity />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
