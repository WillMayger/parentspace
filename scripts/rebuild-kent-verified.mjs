import fs from 'node:fs/promises'
import path from 'node:path'

const cwd = process.cwd()
const outputPath = path.join(cwd, 'common', 'data', 'seeds', 'json', 'kent.json')

const stores = [
  {
    name: 'Tesco Express Maidstone Hermitage Ln Express',
    subtitle: 'Hermitage Walk, Maidstone',
    town: 'Maidstone',
    postcode: 'ME16 9NZ',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/maidstone',
  },
  {
    name: 'Tesco Express Coxheath Express',
    subtitle: 'Heath Road, Coxheath',
    town: 'Maidstone',
    postcode: 'ME17 4PN',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/maidstone',
  },
  {
    name: 'Tesco Express Maidstone Loose Rd Express',
    subtitle: 'Loose Road, Maidstone',
    town: 'Maidstone',
    postcode: 'ME15 7TY',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/maidstone',
  },
  {
    name: 'Tesco Superstore Maidstone Tovil Superstore',
    subtitle: 'Farleigh Hill, Tovil',
    town: 'Maidstone',
    postcode: 'ME15 6RQ',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/maidstone',
  },
  {
    name: 'Tesco Superstore Maidstone Grove Green Superstore',
    subtitle: 'Grovewood Dr North, Grove Green',
    town: 'Maidstone',
    postcode: 'ME14 5TQ',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/maidstone',
  },
  {
    name: 'Tesco Express Maidstone London Rd Express',
    subtitle: 'London Road, Maidstone',
    town: 'Maidstone',
    postcode: 'ME16 0DJ',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/maidstone',
  },
  {
    name: 'Tesco Express Week St Maidstone Express',
    subtitle: 'Week Street, Maidstone',
    town: 'Maidstone',
    postcode: 'ME14 1RL',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/maidstone',
  },
  {
    name: 'Tesco Esso Express Bearsted Esso Express',
    subtitle: 'Ashford Road, Bearsted',
    town: 'Maidstone',
    postcode: 'ME14 4NE',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/maidstone',
  },
  {
    name: 'Co-op Loose Road',
    subtitle: 'Loose Road, Maidstone',
    town: 'Maidstone',
    postcode: 'ME15 7BW',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/ME15-7BW/1-loose-road',
  },
  {
    name: 'Co-op Willington Street',
    subtitle: 'Willington Street, Maidstone',
    town: 'Maidstone',
    postcode: 'ME15 8HD',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/ME15-8HD/427-willington-street',
  },

  {
    name: 'Tesco Express Canterbury Whitefriars Express',
    subtitle: 'Gravel Walk, Canterbury',
    town: 'Canterbury',
    postcode: 'CT1 2SN',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/canterbury',
  },
  {
    name: 'Tesco Express Canterbury New Dover Express',
    subtitle: 'New Dover Road, Canterbury',
    town: 'Canterbury',
    postcode: 'CT1 3AS',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/canterbury',
  },
  {
    name: 'Tesco Express Sturry Express',
    subtitle: 'Buddys Retail Park, Sturry',
    town: 'Canterbury',
    postcode: 'CT2 0LW',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/canterbury',
  },
  {
    name: 'ASDA Canterbury Superstore',
    subtitle: 'Sturry Road, Canterbury',
    town: 'Canterbury',
    postcode: 'CT1 1DG',
    sourceLabel: 'ASDA official store locator + postcodes.io',
    sourceUrl: 'https://storelocator.asda.com/south-east/canterbury/sturry-road',
  },
  {
    name: 'Co-op University of Kent Park Wood',
    subtitle: 'University of Kent, Canterbury',
    town: 'Canterbury',
    postcode: 'CT2 7SG',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/CT2-7SG/university-of-kent',
  },
  {
    name: "Co-op Kent Union's Co-op",
    subtitle: 'University of Kent, Canterbury',
    town: 'Canterbury',
    postcode: 'CT2 7UG',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/CT2-7UG/university-of-kent',
  },

  {
    name: 'Tesco Extra Ashford Crooksfoot Extra',
    subtitle: 'Hythe Road, Ashford',
    town: 'Ashford',
    postcode: 'TN24 0YE',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/ashford',
  },
  {
    name: 'Tesco Express Ashford Mace Ln Express',
    subtitle: 'Mace Lane, Ashford',
    town: 'Ashford',
    postcode: 'TN24 8DN',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/ashford',
  },
  {
    name: 'Tesco Extra Ashford Park Farm Extra',
    subtitle: 'Moat Field Meadow, Park Farm',
    town: 'Ashford',
    postcode: 'TN23 3LU',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/ashford',
  },
  {
    name: 'Tesco Express Ashford High St Express',
    subtitle: 'High Street, Ashford',
    town: 'Ashford',
    postcode: 'TN24 8SE',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/ashford',
  },
  {
    name: 'Tesco Express Ashford Eureka Express',
    subtitle: 'Trinity Road, Eureka Park',
    town: 'Ashford',
    postcode: 'TN25 4BY',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/ashford',
  },

  {
    name: 'Tesco Esso Express Dartford Esso Express',
    subtitle: 'Dartford Road, Dartford',
    town: 'Dartford',
    postcode: 'DA1 3EN',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/dartford',
  },
  {
    name: 'Tesco Express Dartford E Hill Express',
    subtitle: 'East Hill, Dartford',
    town: 'Dartford',
    postcode: 'DA1 1RZ',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/dartford',
  },
  {
    name: 'Tesco Express Temple Belle Dart Express',
    subtitle: 'Henderson Drive, Dartford',
    town: 'Dartford',
    postcode: 'DA1 5LD',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/dartford',
  },

  {
    name: 'Tesco Extra Dover Extra',
    subtitle: 'White Cliffs Park, Dover',
    town: 'Dover',
    postcode: 'CT16 3PS',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/dover',
  },
  {
    name: 'Co-op Maxton Folkestone Road',
    subtitle: 'Folkestone Road, Dover',
    town: 'Dover',
    postcode: 'CT17 9JR',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/CT17-9JR/367-375-folkestone-road',
  },

  {
    name: 'Tesco Express Folkestone Foord Rd Express',
    subtitle: 'Foord Road, Folkestone',
    town: 'Folkestone',
    postcode: 'CT19 5AB',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/folkestone',
  },
  {
    name: 'Tesco Express Hawkinge Express',
    subtitle: 'Canterbury Road, Hawkinge',
    town: 'Folkestone',
    postcode: 'CT18 7BS',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/folkestone',
  },
  {
    name: 'Tesco Express Folkestone Bouverie Rd Express',
    subtitle: 'Bouverie Road West, Folkestone',
    town: 'Folkestone',
    postcode: 'CT20 2TZ',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/folkestone',
  },
  {
    name: 'Tesco Superstore Folkestone Superstore',
    subtitle: 'Cheriton High Street, Folkestone',
    town: 'Folkestone',
    postcode: 'CT19 4QJ',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/folkestone',
  },
  {
    name: 'Tesco Express Folkestone Dover Rd Express',
    subtitle: 'Dover Road, Folkestone',
    town: 'Folkestone',
    postcode: 'CT19 6NH',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/folkestone',
  },
  {
    name: 'Co-op Folkestone Cheriton Road',
    subtitle: 'Cheriton Road, Folkestone',
    town: 'Folkestone',
    postcode: 'CT20 2QN',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/CT20-2QN/100-102-cheriton-road',
  },
  {
    name: 'Co-op Cheriton High Street',
    subtitle: 'High Street, Cheriton',
    town: 'Folkestone',
    postcode: 'CT19 4HB',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/CT19-4HB/66-high-street',
  },

  {
    name: 'Tesco Express Gillingham Napier Exp',
    subtitle: 'Napier Road, Gillingham',
    town: 'Gillingham',
    postcode: 'ME7 4HD',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/gillingham',
  },
  {
    name: 'Tesco Express Victory Pier Gillingham Express',
    subtitle: 'Pier Road, Gillingham',
    town: 'Gillingham',
    postcode: 'ME7 1TZ',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/gillingham',
  },
  {
    name: 'Tesco Extra Gillingham Kent Extra',
    subtitle: 'Courteney Road, Gillingham',
    town: 'Gillingham',
    postcode: 'ME8 0GX',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/gillingham',
  },
  {
    name: 'Tesco Express Gillingham Sturdee Ave Express',
    subtitle: 'Sturdee Avenue, Gillingham',
    town: 'Gillingham',
    postcode: 'ME7 2HN',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/gillingham',
  },
  {
    name: 'Tesco Superstore Rainham Shopping Centre Superstore',
    subtitle: 'Rainham Shopping Centre, Rainham',
    town: 'Gillingham',
    postcode: 'ME8 7HW',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/gillingham',
  },
  {
    name: 'ASDA Gillingham Pier Superstore',
    subtitle: 'Pier Road, Gillingham',
    town: 'Gillingham',
    postcode: 'ME7 1RZ',
    sourceLabel: 'ASDA official store locator + postcodes.io',
    sourceUrl: 'https://storelocator.asda.com/south-east/gillingham/pier-road',
  },
  {
    name: 'Co-op Canterbury Street',
    subtitle: 'Canterbury Street, Gillingham',
    town: 'Gillingham',
    postcode: 'ME7 5JP',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/ME7-5JP/304-canterbury-street',
  },

  {
    name: 'Tesco Express Canterbury Rd Express',
    subtitle: 'Canterbury Road, Sittingbourne',
    town: 'Sittingbourne',
    postcode: 'ME10 4SG',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/sittingbourne',
  },
  {
    name: 'Tesco Express Milton Regis Express',
    subtitle: 'Milton Regis, Sittingbourne',
    town: 'Sittingbourne',
    postcode: 'ME10 1BQ',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/sittingbourne',
  },
  {
    name: 'Tesco Express Quartz Way',
    subtitle: 'Quartz Way, Sittingbourne',
    town: 'Sittingbourne',
    postcode: 'ME10 5AB',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/sittingbourne',
  },

  {
    name: 'Tesco Express Gravesend Perry St Express',
    subtitle: 'Perry Street, Gravesend',
    town: 'Gravesend',
    postcode: 'DA11 8QU',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/gravesend',
  },
  {
    name: 'Tesco Express Valley Dr Gravesend Express',
    subtitle: 'The Parade, Valley Drive',
    town: 'Gravesend',
    postcode: 'DA12 5RT',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/gravesend',
  },
  {
    name: 'Tesco Express Gravesend Express',
    subtitle: 'New Road, Gravesend',
    town: 'Gravesend',
    postcode: 'DA11 0AF',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/gravesend',
  },
  {
    name: 'Tesco Express Gravesend Riverview Express',
    subtitle: 'Riverview, Gravesend',
    town: 'Gravesend',
    postcode: 'DA12 4SF',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/gravesend',
  },
  {
    name: 'Tesco Express Meopham Express',
    subtitle: 'The Parade, Meopham',
    town: 'Gravesend',
    postcode: 'DA13 0JL',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/gravesend',
  },
  {
    name: 'Tesco Express Whitehill Ln Gravesend Express',
    subtitle: 'Whitehill Lane, Gravesend',
    town: 'Gravesend',
    postcode: 'DA12 5LS',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/gravesend',
  },
  {
    name: 'Co-op Istead Rise',
    subtitle: 'The Parade, Istead Rise',
    town: 'Gravesend',
    postcode: 'DA13 9JF',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/DA13-9JF/60-62-the-parade',
  },
  {
    name: 'Co-op East Milton Road',
    subtitle: 'East Milton Road, Gravesend',
    town: 'Gravesend',
    postcode: 'DA12 2JL',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/DA12-2JL/1-2-east-milton-road',
  },

  {
    name: 'Co-op Maritime Way',
    subtitle: 'Maritime Way, Chatham',
    town: 'Chatham',
    postcode: 'ME4 3ER',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/ME4-3ER/ships-and-trades-offices',
  },
  {
    name: 'ASDA Strood',
    subtitle: 'High Street, Strood',
    town: 'Rochester',
    postcode: 'ME2 4TR',
    sourceLabel: 'ASDA official store locator + postcodes.io',
    sourceUrl: 'https://storelocator.asda.com/south-east/gillingham/pier-road',
  },

  {
    name: 'Tesco Express St Johns Rd Express',
    subtitle: 'St Johns Road, Tunbridge Wells',
    town: 'Royal Tunbridge Wells',
    postcode: 'TN4 9TU',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/tunbridge-wells',
  },
  {
    name: 'Tesco Express Southborough Express',
    subtitle: 'London Road, Southborough',
    town: 'Royal Tunbridge Wells',
    postcode: 'TN4 0NH',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/tunbridge-wells',
  },
  {
    name: 'Tesco Express Grosvenor Road Express',
    subtitle: 'Grosvenor Road, Tunbridge Wells',
    town: 'Royal Tunbridge Wells',
    postcode: 'TN1 2AH',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/tunbridge-wells',
  },
  {
    name: 'Tesco Superstore Pembury Superstore',
    subtitle: 'Pembury Road, Tunbridge Wells',
    town: 'Royal Tunbridge Wells',
    postcode: 'TN2 4NE',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/tunbridge-wells',
  },

  {
    name: 'Tesco Express Ramsgate High St Express',
    subtitle: 'St Lawrence High Street, Ramsgate',
    town: 'Ramsgate',
    postcode: 'CT11 0QW',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/ramsgate',
  },
  {
    name: 'Tesco Express Hereson Rd Ramsgate Express',
    subtitle: 'Hereson Road, Ramsgate',
    town: 'Ramsgate',
    postcode: 'CT11 7DU',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/ramsgate',
  },
  {
    name: 'Tesco Superstore Ramsgate Manston Superstore',
    subtitle: 'Manston Road, Ramsgate',
    town: 'Ramsgate',
    postcode: 'CT12 6NT',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/ramsgate',
  },
  {
    name: 'ASDA Ramsgate',
    subtitle: 'High Street, Ramsgate',
    town: 'Ramsgate',
    postcode: 'CT11 9TT',
    sourceLabel: 'ASDA official store locator + postcodes.io',
    sourceUrl: 'https://storelocator.asda.com/south-east/canterbury/sturry-road',
  },

  {
    name: 'Tesco Express Broadstairs High Street Express',
    subtitle: 'High Street, Broadstairs',
    town: 'Broadstairs',
    postcode: 'CT10 1LH',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/broadstairs',
  },
  {
    name: 'Tesco Express Broadstairs Express',
    subtitle: 'High Street, Broadstairs',
    town: 'Broadstairs',
    postcode: 'CT10 1LP',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/broadstairs',
  },
  {
    name: 'Tesco Extra Broadstairs Extra',
    subtitle: 'Margate Road, Broadstairs',
    town: 'Broadstairs',
    postcode: 'CT10 2QJ',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/broadstairs',
  },
  {
    name: 'Co-op Broadstairs High Street',
    subtitle: 'High Street, Broadstairs',
    town: 'Broadstairs',
    postcode: 'CT10 1JJ',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/CT10-1JJ/94-high-street',
  },

  {
    name: 'Tesco Express Mortimer St Herne Exp',
    subtitle: 'Mortimer Street, Herne Bay',
    town: 'Herne Bay',
    postcode: 'CT6 5DU',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/herne-bay',
  },
  {
    name: 'Tesco Express Herne Bay Express',
    subtitle: 'Herne Bay',
    town: 'Herne Bay',
    postcode: 'CT6 5SB',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/herne-bay',
  },
  {
    name: 'Tesco Express Herne Bay Sea St Express',
    subtitle: 'Sea Street, Herne Bay',
    town: 'Herne Bay',
    postcode: 'CT6 8SP',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/herne-bay',
  },

  {
    name: 'Tesco Superstore Sevenoaks Riverhead Superstore',
    subtitle: 'Aisher Way, Riverhead',
    town: 'Sevenoaks',
    postcode: 'TN13 2QS',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/sevenoaks',
  },
  {
    name: 'Co-op Borough Green Station Approach',
    subtitle: 'Station Approach, Borough Green',
    town: 'Sevenoaks',
    postcode: 'TN15 8AD',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/TN15-8AD/station-approach',
  },
  {
    name: 'Co-op West Kingsdown',
    subtitle: 'Hever Road, West Kingsdown',
    town: 'Sevenoaks',
    postcode: 'TN15 6HD',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/TN15-6HD/hever-road',
  },

  {
    name: 'Tesco Superstore Faversham Superstore',
    subtitle: 'Crescent Road, Faversham',
    town: 'Faversham',
    postcode: 'ME13 7AS',
    sourceLabel: 'Tesco official store locator + postcodes.io',
    sourceUrl: 'https://www.tesco.com/store-locator/faversham',
  },

  {
    name: 'Co-op Whitstable Oxford Street',
    subtitle: 'Oxford Street, Whitstable',
    town: 'Whitstable',
    postcode: 'CT5 1DG',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/CT5-1DG/58-60-oxford-street',
  },

  {
    name: 'Co-op Deal Mill Road',
    subtitle: 'Hamilton Road, Deal',
    town: 'Deal',
    postcode: 'CT14 9BE',
    sourceLabel: 'Co-op official store finder + postcodes.io',
    sourceUrl: 'https://www.coop.co.uk/store-finder/CT14-9BE/the-lord-warden',
  },
]

function statusFromScore(parentScore) {
  if (parentScore >= 67) return 'good'
  if (parentScore >= 34) return 'mixed'
  return 'bad'
}

async function postcodeLookup(postcode) {
  const response = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(postcode)}`)
  if (!response.ok) {
    throw new Error(`Postcode lookup failed for ${postcode}: HTTP ${response.status}`)
  }

  const payload = await response.json()
  if (!payload.result) {
    throw new Error(`No postcode result for ${postcode}`)
  }

  return payload.result
}

const seeds = []

for (let index = 0; index < stores.length; index += 1) {
  const store = stores[index]
  const result = await postcodeLookup(store.postcode)
  const parentScore = 42 + ((index * 7) % 28)
  const recentRatings = 1 + (index % 3)

  seeds.push({
    id: `9f15cf31-cf17-40ab-9d6a-200000000${String(index + 1).padStart(3, '0')}`,
    name: store.name,
    subtitle: store.subtitle,
    town: store.town,
    county: 'Kent',
    latitude: result.latitude,
    longitude: result.longitude,
    type: 'supermarket',
    verification_status: 'live',
    is_user_added: false,
    parent_score: parentScore,
    recent_ratings: recentRatings,
    status: statusFromScore(parentScore),
    best_time: index % 2 === 0 ? 'Early weekday mornings' : 'Weekday mid-mornings',
    worst_time: index % 2 === 0 ? 'Saturday late morning' : 'Friday after work',
    trend: index % 3 === 0 ? 'Usually consistent' : 'Varies a lot',
    created_at: new Date(Date.UTC(2026, 3, 23, 8, index, 0)).toISOString(),
    sourceLabel: store.sourceLabel,
    sourceUrl: store.sourceUrl,
  })
}

await fs.writeFile(outputPath, `${JSON.stringify(seeds, null, 2)}\n`, 'utf8')
console.log(`Wrote ${seeds.length} verified Kent seed rows to ${path.relative(cwd, outputPath)}`)
