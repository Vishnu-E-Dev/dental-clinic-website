export type DemoTreatmentCard = {
  name: string;
  description: string;
  href: string;
};

export type DemoDoctorCard = {
  name: string;
  role: string;
  specialty: string;
  href: string;
  initials: string;
};

export type DemoTestimonialCard = {
  quote: string;
  attribution: string;
  context: string;
  isDemonstration: true;
};

export type DemoBlogCard = {
  title: string;
  excerpt: string;
  href: string;
  category: string;
  dateLabel: string;
};

export type DemoSmileCase = {
  title: string;
  category: string;
  description: string;
  beforeSrc: string;
  afterSrc: string;
};
