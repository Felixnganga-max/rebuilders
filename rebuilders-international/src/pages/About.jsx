import { stats } from "../lib/mockData";
import Photo from "../components/Photo";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal, { RevealItem, Stagger } from "../components/Reveal";
import Icon from "../components/Icon";
import CTABanner from "../components/home/CTABanner";
import WhoWeServe from "../components/home/WhoWeServe";
import { assets } from "../assets/assets";

// Unsplash placeholders: replace with real photos
const img = assets
const whoImg = img.reb11
const storyImg = img.reb12
const morrisImg = img.morris // NOT Morris: replace

const whoWeAre = [
  "Rebuilders Mentorship Academy is a holistic youth and teenage development institution committed to nurturing, mentoring and equipping children and young people aged 9–22 years to become emotionally healthy, mentally empowered, socially responsible and purpose-driven individuals.",
  "We believe that preparing young people for life goes beyond academic achievement. Today’s children, teenagers and young adults need much more than academic knowledge to navigate the complexities of growing up and transition successfully into adulthood.",
  "They need guidance, mentorship, self-awareness, emotional intelligence, positive values, essential life skills and the ability to make responsible decisions.",
  "At Rebuilders Mentorship Academy, we provide structured mentorship and development experiences that address the mental, emotional, social, personal and academic dimensions of a young person’s life.",
  "We create intentional spaces where young people can discover their identities, understand themselves, recognise their potential, develop healthy relationships, overcome personal challenges and acquire the competencies needed to thrive.",
  "Our work is anchored in the understanding that every young person has potential worth nurturing and a future worth preparing for.",
  "We are Kingdom-minded in our approach, guided by Christian values and committed to delivering our work with professionalism, integrity, compassion and a strong sense of purpose.",
];

const targetGroups = [
  ["Preteens (9–12 years)", "Supporting the transition from childhood into adolescence through identity development, confidence, emotional awareness and foundational life skills."],
  ["Teenagers (13–17 years)", "Equipping adolescents to navigate identity, emotional development, relationships, sexuality, peer pressure, decision-making and personal responsibility."],
  ["Young Adults (18–22 years)", "Supporting the transition into adulthood through self-discovery, purpose, relationships, independence, responsible decision-making and essential life competencies."],
];

const direction = [
  ["Our Mission", [
    "To provide comprehensive mentorship and holistic development opportunities that equip children and young people aged 9–22 with the knowledge, values, emotional competencies and practical life skills necessary to navigate life’s challenges, realise their potential and become responsible, productive and purpose-driven individuals.",
    "We also seek to empower parents, educators and other stakeholders with the knowledge and tools to create supportive environments where young people can flourish.",
    "Through targeted initiatives, we remain committed to supporting underprivileged children in pursuing their academic aspirations and accessing opportunities that can transform their futures.",
  ]],
  ["Our Vision", ["To raise a generation of empowered, self-aware, emotionally intelligent and purpose-driven young people who are equipped to lead fulfilling lives, contribute positively to society and realise their fullest potential."]],
  ["Our Motto", ["Inspiring Greatness Through Mentorship."]],
];

const beliefs = [
  "Every young person has potential worth nurturing.",
  "Development must be holistic, addressing emotional, psychological, social, personal and academic growth.",
  "Mentorship and positive role models make a difference.",
  "Parents are essential partners in the development of young people.",
  "Character, values, integrity, responsibility and accountability matter.",
];

const areas = [
  "Holistic teenage and youth development.",
  "Emotional intelligence and emotional regulation.",
  "Identity, self-awareness and personal development.",
  "Self-esteem, confidence and self-worth.",
  "Sexuality education and healthy relationships.",
  "Communication, boundaries and assertiveness.",
  "Decision-making, peer pressure and personal responsibility.",
  "Academic growth and personal excellence.",
  "Essential life skills and preparation for adulthood.",
  "Parent empowerment and intentional parenting.",
];

const commitment = [
  "We are committed to creating meaningful developmental experiences that go beyond temporary motivation.",
  "Our desire is to see every young person grow in their understanding of themselves, develop healthy perspectives, build positive relationships, take responsibility for their choices and become equipped to navigate life with confidence and purpose.",
  "At Rebuilders Mentorship Academy, we are not simply preparing young people to grow older. We are committed to helping them grow into responsible, capable and well-rounded individuals.",
];

const story = [
  ["How Rebuilders Mentorship Academy Began", [
    "Rebuilders Mentorship Academy was born in 2020, during the COVID-19 pandemic, out of a growing desire to reach and positively influence more teenagers beyond the boundaries of physical school visits.",
    "Having worked as a high school teacher and interacted closely with teenagers, Doris Limaya had witnessed firsthand the struggles many young people were silently navigating. Through school visits, mentorship engagements and conversations with students, she encountered teenagers dealing with difficult family dynamics, challenges associated with single-parent households, parental conflicts, emotional struggles, sexual manipulation and other personal challenges that were affecting their well-being and academic performance.",
    "These experiences revealed a critical need: teenagers needed more than academic instruction. They needed intentional mentorship, guidance, safe spaces to express themselves and people who could help them navigate the complexities of growing up.",
    "Before the pandemic, Doris had opportunities to visit schools and churches, where she was invited to speak and mentor young people. However, the COVID-19 lockdowns disrupted physical engagements and presented a new challenge: how could she continue reaching young people when visiting schools was no longer possible?",
    "Rather than allow geographical limitations to restrict the impact of her work, she saw an opportunity to take mentorship online.",
    "That is how Rebuilders Mentorship Academy was born in 2020.",
    "What began as an initiative to share experiences, raise awareness about the challenges teenagers face and reach more young people through online platforms gradually developed into a structured mentorship institution.",
    "In 2022, Rebuilders Mentorship Academy was formally established and registered as a foundation, marking an important milestone in its journey.",
  ]],
  ["Our Growth and Global Reach", [
    "What began with a desire to reach more teenagers beyond physical school visits has grown into an international mentorship initiative.",
    "Today, Rebuilders Mentorship Academy reaches young people across Kenya and beyond, with mentorship engagements extending to different parts of Africa, the United States and the United Kingdom.",
    "We have had the privilege of working with young people in countries including Cameroon, Namibia, Botswana, South Africa and other parts of East, West and Central Africa, as well as the USA and UK.",
    "Our growth reinforces one important belief: the challenges teenagers experience are not confined by geographical boundaries. Although every young person’s circumstances are unique and require individual understanding, the need for guidance, mentorship and holistic development is universal.",
  ]],
  ["Looking Ahead", [
    "Our vision remains to reach and positively transform as many young people as possible, regardless of where they live.",
    "We desire to build an institution that makes intentional mentorship and holistic development accessible to more children, teenagers and young adults across the world.",
    "We are grateful for how far the journey has brought us, but we recognise that there is still so much more to do.",
    "Rebuilders Mentorship Academy was born out of a need to reach more young people. Today, that need continues to drive our vision, our work and our commitment to the next generation.",
    "Inspiring Greatness Through Mentorship.",
  ]],
];

const sharedVision = [
  "Beyond their individual areas of specialisation, Doris and Morris share a common conviction: young people need intentional preparation for life, not just academic education.",
  "As partners in the vision behind Rebuilders Mentorship Academy, they are committed to building an institution that provides meaningful mentorship and holistic development opportunities for the next generation.",
  "Their complementary areas of focus allow the academy to address the distinct developmental needs of both boys and girls while maintaining one unified institutional vision.",
  "Their shared commitment is simple: to inspire greatness, nurture potential and equip the next generation for life.",
];

const founders = [
  { name: "Doris Limaya", role: "Founder | Holistic Teens Coach | Counsellor | Mentor", photo: assets.coach, bio: [
    "Doris Limaya is a seasoned Holistic Teens Coach, Counsellor and Mentor with over a decade of experience working with children, preteens, teenagers and young adults.",
    "With a background in education and over five years of high school teaching experience and a decade in active mentorship and coaching adolescents, Doris brings a deep understanding of adolescent development, teenage behaviour, emotional needs and the complexities of growing up.",
    "Her work is particularly centred on the holistic development of girls, with a strong focus on aged 10–18.",
    "Doris recognises that the teenage years are a defining period in a girl’s life, when identity, self-worth, confidence, relationships, emotional development and personal values are continually taking shape.",
    "Through structured mentorship, coaching, counselling support, assessments and developmental programmes, she helps girls understand themselves, build healthy self-esteem, develop emotional intelligence, establish healthy boundaries, navigate peer pressure and make responsible life decisions.",
    "Her areas of focus include emotional regulation, identity development, self-awareness, confidence, sexuality education, relationships, communication, assertiveness, personal responsibility and preparation for adulthood.",
    "Doris is passionate about helping parents understand their teenagers beyond their behaviour and equipping them with practical approaches to support their children’s development.",
    "Her vision is to raise a generation of girls who are confident in their identity, emotionally grounded, socially competent, responsible and equipped to navigate life with purpose.",
  ] },
  { name: "Morris Muthomi", role: "Co-Founder | Boys’ Coach | Counsellor | Mentor", photo: morrisImg, bio: [
    "Morris Muthomi is a Boys’ Coach, Counsellor and Mentor passionate about the holistic development of boys and the preparation of young men for responsible adulthood.",
    "As Co-Founder of Rebuilders Mentorship Academy, and a practicing teacher of chemistry and physics for over 15 years in active service, Morris leads the academy’s boys’ development initiatives, focusing on the unique experiences, developmental needs and challenges boys encounter as they transition through adolescence as well as helping both boys and girls in academic achievement.",
    "His work centres on helping boys develop a healthy understanding of identity, manhood, emotional development, discipline, responsibility, relationships and personal values.",
    "Through mentorship and structured developmental engagements, he seeks to equip boys with the confidence, self-awareness, emotional competencies and practical life skills necessary to navigate life’s challenges and make responsible decisions.",
    "Morris believes that raising responsible young men requires intentional guidance, positive role modelling, accountability and meaningful conversations that prepare boys for the responsibilities of adulthood.",
    "His commitment is to help boys grow beyond societal expectations of masculinity and develop into emotionally grounded, disciplined, respectful, responsible and purpose-driven young men.",
  ] },
];

const programmesIntro = [
  "At Rebuilders Mentorship Academy, we recognise that every developmental stage comes with unique needs and challenges. A preteen preparing for adolescence has different needs from a teenager navigating identity and independence, just as a young adult preparing for adulthood requires different guidance.",
  "We offer structured, age-appropriate programmes designed to promote holistic development, strengthen essential life skills and equip individuals to thrive. Our programmes also extend to parents, teachers and other stakeholders who play an important role in shaping the next generation.",
];

const programmes = [
  ["Holistic Teen Programme", "Target age: 13–17 years", [
    "A structured mentorship programme designed to equip teenagers with the emotional, psychological, social and personal competencies needed to navigate adolescence successfully.",
    "The programme addresses the realities of teenage development, helping young people build self-awareness, confidence, emotional intelligence, healthy relationships and responsible decision-making skills.",
  ]],
  ["Tween to Teen Success Programme", "Target age: 9–12 years", [
    "A developmental programme that prepares preteens for the transition from childhood into adolescence.",
    "It provides foundational knowledge, values and practical life skills to help children understand the changes associated with growing up, develop confidence and approach adolescence with awareness and readiness.",
  ]],
  ["Design Your Purpose Path", "Target age: 18–22 years", [
    "A development programme designed to guide young adults through self-discovery, purpose exploration and the transition into independent adulthood.",
    "It helps participants gain clarity about their strengths, aspirations and future direction while developing the responsibility, confidence and life skills needed to make informed decisions.",
  ]],
  ["Parents Reset Programme", "Target audience: Parents and caregivers", [
    "A parenting development programme designed to equip parents with practical knowledge and skills to understand their children, strengthen family relationships and become more intentional in their parenting.",
    "The programme encourages parents to reflect on their parenting approaches, understand children’s developmental needs and adopt healthier ways of communicating, disciplining and guiding their children.",
  ]],
  ["Teen Mastery Programme", "Target audience: Teachers, educators, mentors, counsellors and other stakeholders working closely with teenagers.", [
    "A professional training and capacity-building programme designed to equip individuals working with teenagers with the knowledge and practical skills to understand, mentor and support adolescents effectively.",
    "The programme builds competence in adolescent development, teenage behaviour, communication, emotional needs and effective mentorship.",
    "The goal is to develop knowledgeable, competent and intentional teen mentors, educators and stakeholders who positively influence adolescent development.",
  ]],
];

const Text = ({ items }) => items.map((t) => <p key={t} className="mt-4 text-base text-brand-ink/75 sm:text-lg">{t}</p>);

const Heading = ({ children }) => <h3 className="mt-10 text-2xl font-extrabold">{children}</h3>;

const Bullets = ({ items }) => (
  <ul className="mt-5 grid list-disc gap-x-10 gap-y-2 pl-5 text-base text-brand-ink/75 sm:text-lg marker:text-brand-purple md:grid-cols-2">
    {items.map((t) => <li key={t}>{t}</li>)}
  </ul>
);

const Frame = ({ src, alt }) => (
  <div className="mx-auto w-full max-w-md border-4 border-brand-purple shadow-card sm:border-8">
    <Photo src={src} alt={alt} className="aspect-square w-full sm:aspect-[4/5]" />
  </div>
);

export default function About() {
  return (
    <div className="overflow-x-clip">
      <PageHero image={assets.reb5} pill="About Us" title="Rebuilders" highlight="Mentorship Academy" text="Inspiring Greatness Through Mentorship." />

      {/* Who we are */}
      <section className="py-14 md:py-20 lg:py-24">
        <div className="container-x grid items-start gap-8 lg:gap-14 lg:grid-cols-2">
          <Reveal from="left"><Frame src={whoImg} alt="Young people together" /></Reveal>
          <div>
            <SectionHeading title="Who" highlight="We Are" />
            <Text items={whoWeAre} />
          </div>
        </div>

        <div className="container-x mt-12 lg:mt-20">
          <SectionHeading center title="Our Target" highlight="Group" />
          <div className="mx-auto max-w-3xl text-center">
            <Text items={[
              "We serve children and young people aged 9–22 years, providing age-appropriate mentorship, guidance and holistic development experiences that respond to their different developmental needs.",
              "Our target group encompasses:",
            ]} />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {targetGroups.map(([title, text]) => (
              <div key={title} className="bg-brand-mist p-6 sm:p-7">
                <h3 className="text-xl font-extrabold">{title}</h3>
                <p className="mt-2 text-brand-ink/70">{text}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto max-w-3xl text-center">
            <Text items={["Our approach recognises that each developmental stage comes with unique experiences, challenges and opportunities. We therefore provide age-appropriate mentorship and support rather than applying a one-size-fits-all approach."]} />
          </div>
        </div>
      </section>

      <section className="bg-brand-mist py-14 md:py-20 lg:py-24">
        <div className="container-x grid gap-5 lg:grid-cols-5 lg:gap-8">
          <div className="border-t-8 border-brand-purple bg-white p-6 sm:p-10 lg:col-span-3">
            <h3 className="text-2xl font-extrabold sm:text-3xl">{direction[0][0]}</h3>
            <Text items={direction[0][1]} />
          </div>
          <div className="flex flex-col gap-5 lg:col-span-2 lg:gap-8">
            <div className="flex-1 border-t-8 border-brand-purple bg-white p-6 sm:p-10">
              <h3 className="text-2xl font-extrabold sm:text-3xl">{direction[1][0]}</h3>
              <Text items={direction[1][1]} />
            </div>
            <div className="bg-brand-purple p-6 text-white sm:p-10">
              <h3 className="text-lg font-bold">{direction[2][0]}</h3>
              <p className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl">{direction[2][1][0]}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading title="What We" highlight="Believe" />
          <Text items={["At Rebuilders Mentorship Academy, our work is guided by these foundational beliefs:"]} />
          <Bullets items={beliefs} />
          <Heading>What We Do</Heading>
          <Text items={[
            "We deliver structured programmes and mentorship experiences designed to address the developmental needs of children and young people aged 9–22.",
            "Our areas of work include:",
          ]} />
          <Bullets items={areas} />
          <Heading>Our Commitment</Heading>
          <Text items={commitment} />
        </div>
      </section>

      <section className="bg-brand-black py-12 text-white md:py-20">
        <div className="container-x">
          <Stagger className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s) => (
              <RevealItem key={s.id}>
                <div className="text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center bg-brand-purple"><Icon name={s.icon} size={26} /></span>
                  <p className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">{s.value}</p>
                  <p className="text-white/70">{s.label}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Our story */}
      <section className="py-14 md:py-20 lg:py-24">
        <div className="container-x grid items-start gap-8 lg:gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading title="Our" highlight="Story" />
            {story.map(([title, text]) => (
              <div key={title}>
                <Heading>{title}</Heading>
                <Text items={text} />
              </div>
            ))}
          </div>
          <div className="order-first lg:order-none lg:sticky lg:top-28">
            <Frame src={storyImg} alt="A classroom session" />
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="bg-brand-mist py-14 md:py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading center title="Co-Founders" highlight="Shared Vision" />
          <div className="mx-auto max-w-3xl text-center"><Text items={sharedVision} /></div>
          {founders.map((f, i) => (
            <div key={f.name} className="mt-12 lg:mt-20 grid items-start gap-8 lg:gap-14 lg:grid-cols-2">
              <div className={i % 2 ? "lg:order-2" : ""}><Frame src={f.photo} alt={f.name} /></div>
              <div>
                <h3 className="text-2xl font-extrabold sm:text-3xl">{f.name}</h3>
                <p className="mt-2 font-bold text-brand-purple">{f.role}</p>
                <Text items={f.bio} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Programmes */}
      <section className="py-14 md:py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading center title="Our" highlight="Programmes" />
          <div className="mx-auto max-w-3xl text-center"><Text items={programmesIntro} /></div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {programmes.map(([title, target, text]) => (
              <article key={title} className="bg-brand-mist p-6 sm:p-8 last:lg:col-span-2">
                <h3 className="text-2xl font-extrabold">{title}</h3>
                <p className="mt-2 font-bold text-brand-purple">{target}</p>
                <Text items={text} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <WhoWeServe />
      <CTABanner />
    </div>
  );
}