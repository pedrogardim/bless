const education = [
  'primary_school',
  'elementary_school',
  'high_school',
  'technical_education',
  'university_education',
  'postgraduate',
  'masters_degree',
  'doctorate_degree',
  'mba',
];

const church = [
  'evangelical',
  'catholic',
  'protestant',
  'pentecostal',
  'assembly_of_god',
  'bauptist',
  'christian_congregation',
  'universal',
  'quadrangular',
  'adventist',
  'lutheran',
  'presbyterian',
  'anglican',
  'mundial',
  'no_denominational',
  'charismatic',
  'god_is_lovee',
  'maranata',
  'snow_ball',
  'sara_nossa_terra',
];

const civilStatus = ['single', 'divorced', 'widdow'];

const children = ['no_children', 'one', 'two', 'three_or_more'];

const drink = ['yes', 'no', 'sometimes'];

interface MoreAboutMe {
  [key: string]: string[];
}

const moreAboutMeOptions: MoreAboutMe = {
  civilStatus,
  education,
  church,
  children,
  drink,
};

export default moreAboutMeOptions;
