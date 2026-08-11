export type CampusOption = {
  id: string
  name: string
  city: string
}

export type CollegeOption = {
  id: string
  name: string
  type: string
  state: string
  campuses: CampusOption[]
}

export const colleges: CollegeOption[] = [
  {
    id: 'iit-delhi',
    name: 'IIT Delhi',
    type: 'IIT',
    state: 'Delhi',
    campuses: [{ id: 'iit-delhi-main', name: 'Main Campus', city: 'New Delhi' }],
  },
  {
    id: 'iit-bombay',
    name: 'IIT Bombay',
    type: 'IIT',
    state: 'Maharashtra',
    campuses: [{ id: 'iit-bombay-main', name: 'Powai Campus', city: 'Mumbai' }],
  },
  {
    id: 'iit-madras',
    name: 'IIT Madras',
    type: 'IIT',
    state: 'Tamil Nadu',
    campuses: [{ id: 'iit-madras-main', name: 'Main Campus', city: 'Chennai' }],
  },
  {
    id: 'nit-trichy',
    name: 'NIT Tiruchirappalli',
    type: 'NIT',
    state: 'Tamil Nadu',
    campuses: [
      { id: 'nit-trichy-main', name: 'Main Campus', city: 'Tiruchirappalli' },
    ],
  },
  {
    id: 'du',
    name: 'University of Delhi',
    type: 'Central University',
    state: 'Delhi',
    campuses: [{ id: 'du-main', name: 'North Campus', city: 'New Delhi' }],
  },
  {
    id: 'bhu',
    name: 'Banaras Hindu University',
    type: 'Central University',
    state: 'Uttar Pradesh',
    campuses: [{ id: 'bhu-main', name: 'Main Campus', city: 'Varanasi' }],
  },
  {
    id: 'amu',
    name: 'Aligarh Muslim University',
    type: 'Central University',
    state: 'Uttar Pradesh',
    campuses: [{ id: 'amu-main', name: 'Main Campus', city: 'Aligarh' }],
  },
  {
    id: 'utu',
    name: 'Uttarakhand Technical University',
    type: 'State University',
    state: 'Uttarakhand',
    campuses: [{ id: 'utu-main', name: 'Main Campus', city: 'Dehradun' }],
  },
  {
    id: 'sample-private',
    name: 'CampusOne Demo University',
    type: 'Private University',
    state: 'Uttarakhand',
    campuses: [
      { id: 'sample-main', name: 'Main Campus', city: 'Roorkee' },
    ],
  },
]
