// Placeholder photos from Unsplash (free to use under the Unsplash License).
// They load straight from Unsplash in the browser. Replace any of these with
// your own files, e.g. import hero from "../assets/hero.jpg" or "/images/hero.jpg".

const u = (id, w = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const img = {
  // people
  coach: u("photo-1580894732444-8ecded7900cd", 1000),
  portrait: u("photo-1580894732930-0babd100d356", 900),
  twoWomenLaugh: u("photo-1573496546038-82f9c39f6365", 900),
  twoWomenChairs: u("photo-1573497620053-ea5300f94f21", 900),
  twoWomenLaptop: u("photo-1527689368864-3a821dbccc34", 900),
  twoWomenSofa: u("photo-1524758870432-af57e54afa26", 900),
  // corporate and training
  trainingRoom: u("photo-1542744173-8e7e53415bb0", 900),
  penTable: u("photo-1517048676732-d65bc937f952", 900),
  notebooks: u("photo-1503428593586-e225b39bddfe", 900),
  presenter: u("photo-1556761175-5973dc0f32e7", 900),
  meetingTable: u("photo-1573164574572-cb89e39749b4", 1200),
  gesture: u("photo-1517245386807-bb43f82c33c4", 1200),
  macbook: u("photo-1522881193457-37ae97c905bf", 900),
  stickyNotes: u("photo-1758876203324-8ec35719f7a7", 900),
  // students
  graduate: u("photo-1594750852563-5ed8e0421d40", 900),
  student: u("photo-1759852692971-a2abc6799cbd", 900),
  // counseling and personal growth
  counselor: u("photo-1758273240360-76b908e7582a", 1200),
  therapy: u("photo-1758273241078-8eec353836be", 900),
  armsSpread: u("photo-1542353436-312f0e1f67ff", 900),
  coupleSit: u("photo-1600880292203-757bb62b4baf", 900),
  coupleField: u("photo-1529932398402-e0b30f66a559", 900),
  rockSilhouette: u("photo-1490730141103-6cac27aaab94", 900),
  rockMan: u("photo-1462926703708-44ab9e271d97", 900),
  womanWriting: u("photo-1512238972088-8acb84db0771", 900),
  personChair: u("photo-1511376979163-f804dff7ad7b", 900),
  // books
  books1: u("photo-1543002588-bfa74002ed7e", 700),
  books2: u("photo-1512820790803-83ca734da794", 700),
  books3: u("photo-1497633762265-9d179a990aa6", 700),
  books4: u("photo-1495446815901-a7297e633e8d", 700),
};
