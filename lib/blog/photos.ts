import type { BlogPhoto } from './types';

/**
 * Photos used on the blog. All are free-license Unsplash photos (https://unsplash.com/license: commercial use allowed,
 * credit not required but we show it). Never add Unsplash+ / iStock images or pictures found through image search:
 * those are copyrighted. To add one: save it to public/blog at about 1600px wide, then register it here.
 */
const unsplash = (file: string, alt: string, width: number, height: number, credit: string, page: string): BlogPhoto => ({
  src: `/blog/${file}.jpg`,
  alt,
  width,
  height,
  credit,
  creditUrl: `https://unsplash.com/photos/${page}`,
  source: 'Unsplash',
});

export const photos = {
  handshake: unsplash('partners-shaking-hands', 'Two business partners shaking hands across a desk', 1600, 1067, 'Radission US', 'two-people-shaking-hands-in-front-of-a-laptop-_XeQ8XEWb4Q'),
  teamLaptops: unsplash('team-around-laptops', 'Three colleagues working around two laptops in a bright office', 1600, 1067, 'Lyubomyr Reverchuk', 'a-group-of-people-sitting-around-a-table-with-laptops-rtD_lcsN6_U'),
  receptionTablet: unsplash('reception-desk-tablet', 'Receptionist checking a booking screen on a tablet at a front desk', 1600, 1067, 'Bluestonex', 'woman-using-a-tablet-at-a-reception-desk-Li6MH3rfyPo'),
  shopCounter: unsplash('shop-counter-customer', 'Shop owner serving a customer at the counter', 1600, 1067, 'Christiann Koepke', 'woman-paying-at-shop-counter-dQyS2pMYtok'),
  plumber: unsplash('plumber-hands-busy', 'Plumber with both hands busy fixing pipes under a sink', 1423, 1067, 'Timur Shakerzianov', 'a-man-fixing-a-water-heater-in-a-room-kxuz4YrLxSc'),
  employeeDesk: unsplash('employee-at-desk', 'Office employee taking notes while looking something up on a laptop', 1600, 900, 'Vitaly Gariev', 'a-man-sitting-at-a-desk-working-on-a-laptop-3DN7VYRgyNk'),
  handsLaptop: unsplash('hands-on-laptop', 'Hands typing on a laptop during a meeting', 1600, 1067, 'Priscilla Du Preez', 'a-man-sitting-in-front-of-a-laptop-computer-OEdkPaxYMXU'),
  supportAgent: unsplash('support-agent-headset', 'Customer support agent with a headset at a computer', 1600, 1067, 'BaljkanN4', 'a-smiling-woman-wearing-a-headset-at-a-computer-wnpf3Q5pkXA'),
  supportTeam: unsplash('support-team-headsets', 'Support team members wearing headsets', 1600, 1067, 'Charanjeet Dhiman', 'women-wearing-headsets-in-workspace-mHusyBu4bxM'),
  whiteboard: unsplash('planning-on-whiteboard', 'Two people sketching a marketing plan on a whiteboard', 1600, 1067, 'Kaleidico', 'two-people-drawing-on-whiteboard-26MJGnCM0Wc'),
  audience: unsplash('audience-on-whiteboard', 'Hand writing the word audience on a whiteboard', 1600, 1067, 'Melanie Deziel', 'hand-writing-on-white-board-fSWQPBxqClg'),
  parcels: unsplash('seller-packing-orders', 'Online seller checking an order on a phone beside packed parcels', 1600, 1067, 'Rifki Kurniawan', 'woman-checking-package-with-phone-near-laptop-and-boxes-k63Or81F8-M'),
  dhakaStreet: unsplash('dhaka-rickshaw-street', 'Rickshaws filling a busy shopping street in Dhaka', 1600, 1067, 'Austin Curtis', 'a-group-of-people-walking-down-a-street-with-umbrellas-kK199azc-5o'),
  codeLaptop: unsplash('code-on-laptop', 'Source code open on a laptop in a dark room', 1600, 1067, 'Mohammad Rahmani', 'laptop-screen-displaying-colorful-code-8qEB0fTe9Vw'),
  codeClose: unsplash('code-close-up', 'Close-up of Python source code on a screen', 1599, 1067, 'Chris Ried', 'a-computer-screen-with-a-bunch-of-code-on-it-ieic5Tq8YMk'),
  showroomCars: unsplash('cars-in-showroom', 'New cars lined up in a dealership showroom', 1600, 1067, 'Portafolio fotográfico automotriz', 'several-new-cars-parked-in-a-showroom-AmFj7Xn9x_k'),
  facebookLogin: unsplash('facebook-login-phone', 'Hand holding a phone that shows the Facebook login screen', 1534, 1067, 'Solen Feyissa', 'person-holding-silver-iphone-6-iurEAyYyU_c'),
  serverRack: unsplash('server-rack-dark', 'Server rack glowing green in a dark room', 1600, 900, 'Tyler', 'a-rack-of-electronic-equipment-in-a-dark-room-OnI_TNcIv9U'),
  laptopRegret: unsplash('man-regret-at-laptop', 'Man at a desk covering his face in front of a laptop', 1600, 900, 'Vitaly Gariev', 'man-rubbing-his-face-in-front-of-laptop-bl7h_R-PKpU'),
  videoCall: unsplash('video-call-and-coffee', 'Laptop showing a blurred group video call beside a coffee mug', 1425, 1067, 'Compare Fibre', 'laptop-video-conference-and-coffee-mug-fRGoTJFQAHM'),
  emptyOffice: unsplash('empty-office-desks', 'Office with rows of empty desks and chairs', 1600, 860, 'Bernd Dittrich', 'an-office-with-a-lot-of-desks-and-chairs-pYlBAu3de0w'),
  nightPhone: unsplash('desk-phone-in-the-dark', 'Old desk phone sitting in the dark', 1600, 1067, 'Giorgio Trovato', 'white-and-black-ip-desk-phone-_geAgtjqLzY'),
} satisfies Record<string, BlogPhoto>;
