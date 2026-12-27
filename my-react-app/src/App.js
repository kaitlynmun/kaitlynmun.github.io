import React,{useEffect, useRef, useState} from 'react';
import 'swiper/css';
import 'swiper/css/navigation';
import pp from './Portrait_Circle.png';
import present from './board_consultation_edit.png';
import lsa from './LSA.png';
import lm from './LM.png';
import las from './LAS.png';
import amo from './AMO.png';
import sb from './SB.png';
import mepco from './MEPCO.png';
import roma from './ROMA_Logo_COL_MAIN.svg';
import romaStage from './ROMAStageBW.jpg';
import romaVest from './ROMAVest.JPG';
import romaBanner from './ROMABanner.jpeg'
import csa from './CSA_2024_Col.png';
import csaTable from './CSATable.png';
import csaBannerGreen from './CSABannerGreen.png';
import csaBanner from './CSABanner.png';
import arrow from './arrow.png';
import bgVideo from './Portfolio_Background_Video.mp4';
import logoRev from './Logo_Rev_KM.png';
import bgGraphic from './Portfolio_Bg_Graphic.png';
import bgEndGraphic from './Portfolio_Bg_End_Graphic.png';

import './App.css';


function App()
{
  const targetRefBranding = useRef(null);
  const targetRefReports = useRef(null);
  const targetRefMotion = useRef(null);
  const handleScrollBrand = () => {
    targetRefBranding.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
  const handleScrollReports = () => {
    targetRefReports.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }

   const handleScrollMotion = () => {
    targetRefMotion.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
  
  
  const [isLeftHovered, setIsLeftHovered] = useState(false);
  const [isMidHovered, setIsMidHovered] = useState(false);
  const fadersRef = useRef([]);
  useEffect( () => {
    const observer = new IntersectionObserver((entries,observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting){
          return;
        }
        else{
          entry.target.classList.add('visible');
          observer.unobserve(entry.target)

        }

      })
      
      
    }, {threshold: 0.2, rootMargin: '0px 0px -80px 0px'});

    fadersRef.current.forEach(fader => {
      if (fader) observer
      .observe(fader)
    });
    return () => observer.disconnect();
}, []);

    const addToRefs = (el) => {
      if (el && !fadersRef.current.includes(el)){
        fadersRef.current.push(el)
      }
    }
  





  return (
    <>
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />  

   
  <div style={{ backgroundColor: '#d9d9d9', width: '100%'}}>
  
{/* HERO SECTION */}
  <div className="video-container">
    <video autoPlay muted loop playsInline>
      <source src={bgVideo} type="video/mp4" />
    </video> 
  

    <div ref={addToRefs} className="overlay-text">
      <div ref={addToRefs} className="fade-up" style={{ transitionDelay: '0.5s', 
    width: 'min(90%, 600px)', margin: '0 auto',}}>
        <h2 style={{ fontSize: '1rem', margin: '0 0 2px 0', fontWeight: 'normal', textAlign: 'left' }}>PORTFOLIO</h2>
      </div>

      <div ref={addToRefs} className="outline-square fade-up">
        <div
        ref={addToRefs}
        className="fade-up" style ={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}
      >
      <h1 style={{textAlign: 'center', color: 'white', fontSize: '3.5rem', margin: 0, transitionDelay: '1s'}}>
        Kaitlyn Mun
      </h1>
      </div>

      <div ref={addToRefs} className="fade-up" style={{ transitionDelay: '1.25s', paddingBottom: '0px', display: 'flex', flexDirection: 'column'}}>
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem', marginTop:'2px', fontWeight:'normal' }}>Graphic Designer</h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'row', gap: '8px' , justifyContent: 'center', alignItems: 'center'}}>
        <div ref={addToRefs} className="fade-up" style={{ transitionDelay: '1.5s', display: 'flex' }}>
          <button
            onClick={handleScrollReports} className = "hero-btn">
            Reports
            <img src={arrow} alt="arrow" style={{ height: '20px', paddingLeft: '4px' }} />
          </button>
        </div>

        <div ref={addToRefs} className="fade-up" style={{ transitionDelay: '1.75s', display: 'flex' }}>
          <button
            onClick={handleScrollBrand} className = "hero-btn">
            Branding
            <img src={arrow} alt="arrow" style={{ height: '20px', paddingLeft: '4px' }} />
          </button>
        </div>

        <div ref={addToRefs} className="fade-up" style={{ transitionDelay: '1.9s', display: 'flex' }}>
          <button
            onClick={handleScrollMotion} className = "hero-btn">
            Motion Graphics
            <img src={arrow} alt="arrow" style={{ height: '20px', paddingLeft: '4px' }} />
          </button>
        </div>


      </div>
           
      </div>
    </div>

    </div>
  </div>





{/* BIO SECTION */}

<div> 

 <div className = 'bio-section'>

    <div ref={addToRefs} className="fade-left bio-image-box" style={{transitionDelay: '0.2s'}}>
        <img src={pp} alt='pp' className='bio-img'/>
      </div>


    <div className = 'bio-content' style ={{transitionDelay: '0.2s'}}>
    <div ref={addToRefs} className="fade-up bio-heading-box" style={{transitionDelay: '0.4s'}}>
            <h1>With over 6 years of experience, Kaitlyn turns vision into reality. </h1>
          </div>

    <div ref={addToRefs} className="fade-up bio-text-box" style={{transitionDelay: '0.5s'}}>
            <p>Serving clients in three provinces across Canada, Kaitlyn has served a diverse
range of clients in the municipal, housing, public and
private sectors. She is a dynamic designer and creative
thinker who specializes in turning complex ideas into
successful, finished products. Driven by strong design
principles and a sharp eye for layout and composition, she
collaborates closely with clients to produce high-impact
print and digital materials. Her work has been featured
at conferences, on digital billboards, and in local news
coverage. With hands-on agency experience, she is formally trained in design, branding, and
accessibility. </p>
    </div>

    </div>

    </div> 




{/* SKILLS SECTION */}

    <div className = 'skills-section' style={{backgroundImage: `url(${bgGraphic})`}}>

      <div className = 'skills-text-box'>
            <h2 ref={addToRefs} className = "fade-up skills-title">Skills</h2>
            
            <p ref={addToRefs} className = "fade-up skills-desc" style={{transitionDelay: '0.2s'}}>
              Technically versati, 
              Kaitlyn is highly proficient in the Adobe Creative Suite for layout, vector graphics, and print-ready production. 
              She is also experienced in Canva, PowerPoint, and the broader Microsoft Office suite, 
              allowing her to easily adapt deliverables into accessible, editable templates 
              that internal teams and clients can use with confidence.
 </p>
    </div>

      {/* InDesign */}

    <div class = 'bar-container'>
   
      <div ref={addToRefs} className = 'fade inner-bar-container'>
        <div className = 'bar-bg'></div>
        <div ref={addToRefs} className='progress-90 bar-colour'> </div>
        <div ref={addToRefs} className="fade-up">
            <p className='bar-label'>InDesign</p>  
        </div>

      </div>

      {/* Illustrator */}

      <div ref={addToRefs} className = 'fade inner-bar-container'>
        <div className = 'bar-bg'></div>
        <div ref={addToRefs} className='progress-80 bar-colour'></div>
        <div ref={addToRefs} className="fade-up">
            <p className='bar-label'>Illustrator</p>  
        </div>
      </div>

      {/* Photoshop */}

      <div ref={addToRefs} className = 'fade inner-bar-container'>
        <div className = 'bar-bg'></div>
        <div ref={addToRefs} className='progress-60 bar-colour'></div>
        <div ref={addToRefs} className="fade-up">
            <p className='bar-label'>Photoshop</p>  
        </div>
      </div>
    </div>

    {/* second row */}
    <div ref={addToRefs} className = 'fade bar-container' >
      {/* Premiere Pro */}
      <div ref={addToRefs} className = 'fade inner-bar-container'>
        <div className = 'bar-bg'></div>
        <div ref={addToRefs} className='progress-60 bar-colour'></div>
        <div ref={addToRefs} className="fade-up">
            <p className='bar-label'>Premiere Pro</p>  
        </div>
      </div> 

       {/* After Effects */}

        <div ref={addToRefs} className = 'fade inner-bar-container'>
        <div className = 'bar-bg'></div>
        <div ref={addToRefs} className='progress-70 bar-colour'></div>
        <div ref={addToRefs} className="fade-up">
            <p className='bar-label'>After Effects</p>  
        </div>
      </div>

       {/* Canva */}

        <div ref={addToRefs} className = 'fade inner-bar-container'>
        <div className = 'bar-bg'></div>
        <div ref={addToRefs} className='progress-90 bar-colour'></div>
        <div ref={addToRefs} className="fade-up">
            <p className='bar-label'>Canva</p>  
        </div>
      </div>

    </div>

    </div>


{/* REPORTS SECTION */}
    <div ref={targetRefReports} className='reports-section'>

      <div className='reports-grid'>

      {/* Report 1 */}

      <div ref={addToRefs} className='fade-up report-card' style={{transitionDelay: '0.5s'}}>
        <a href="https://lsac.ca/assets/documents/Library/Documents/Council-Documents/Council-Priorities/lsac-strategic-plan-2026-2029.pdf" target="_blank" rel="noopener noreferrer">
        
        <img src={lsa} alt='Lac Ste. Anne'/>
        </a>
      
      </div>

      {/* Report 2 */}

       <div ref={addToRefs} className='fade-up report-card' style={{transitionDelay: '0.7s'}}>
        <a href="https://lmch.ca/sites/default/files/2026-02/LMCH_MRP_Executive_Summary_FINAL.pdf" target="_blank" rel="noopener noreferrer">
        
        <img src={lm} alt='London Middlesex' />
        </a>
      
      </div>

      {/* Report 3 */}

       <div ref={addToRefs} className="fade-up report-card" style={{transitionDelay: '0.9s'}}>
        <a href="https://www.las.on.ca/sites/default/files/assets/DOCUMENTS/Annual%20Reports/LAS_2024_Annual%20Report.pdf" target="_blank" rel="noopener noreferrer">
        
        <img src={las} alt='LAS Annual Report'/>
        </a>
      
      </div>

      {/* Report 4 */}

      <div ref={addToRefs} className="fade-up report-card" style={{transitionDelay: '1.1s'}}>
        <a href="https://www.amo.on.ca/sites/default/files/assets/DOCUMENTS/Reports/2026/AMO_Pre-Budget_Submission_2026.pdf" target="_blank" rel="noopener noreferrer">
        
        <img src={amo} alt='AMO Pre-Budget Submission'/>
        </a>
      
      </div>

      {/* Report 5 */}

      <div ref={addToRefs} className="fade-up report-card" style={{transitionDelay: '1.3s'}}>
        <a href="https://www.southbruce.ca/media/jrbkegmn/sb_welcome-package_v5_web.pdf" target="_blank" rel="noopener noreferrer">
        
        <img src={sb} alt='South Bruce'/>
        </a>
      
      </div>

      {/* Report 6 */}

      <div ref={addToRefs} className="fade-up report-card" style={{transitionDelay: '1.5s'}}>
        <a href="https://www.mepco.ca/sites/default/files/assets/DOCUMENTS/Annual%20Reports/MEPCOAR2024.pdf" target="_blank" rel="noopener noreferrer">
        
        <img src={mepco} alt='MEPCO Annual Report'/>
        </a>
      
      </div>

      </div>

    

      <div ref={addToRefs} className='fade-up reports-text-box'>


      
          <div>
            <h2 ref={addToRefs} className="fade-up reports-text-inner" style={{fontSize: '3rem',transitionDelay:'1s',margin:0}}>Reports</h2>
            <p ref={addToRefs} className="fade-up reports-text-inner" style={{transitionDelay:'1.2s'}}>From strategic plans to annual reports, Kaitlyn has
          produced content-rich, multi-page layouts for a
          variety of clients across Canada in the public and
          private sector. Utilizing tools in the Adobe Creative
          Suite such as InDesign, as well as PowerPoint,
          and Canva, she translates detailed and complex
          ideas into clear, engaging visual solutions. Her
          
          work includes digitally accessible as well as print-ready
        publications, all delivered to high production
          
          standards adhering to client timelines. All reports are
          available for browsing by clicking each cover.</p>
          </div>
          
      </div>

     </div>


{/* BRANDING SECTION */}

     <div className='branding-wrapper'>

      <div ref={addToRefs} className='branding-section' >

          <div ref={addToRefs} className="fade-up branding-text-box" style={{transitionDelay: '0.5s'}}>
            <h2 ref={targetRefBranding} >Branding</h2>
            <p>Kaitlyn delivers end-to-end visual identity and branding work, guiding projects 
              from initial stakeholder consultations and concepts 
              through to polished logos, brand guidelines, 
              and practical collateral built for real-world rollout.</p>

           
          </div>
      </div>

      <div ref={addToRefs} className="fade-left branding-img-box" style={{transitionDelay: '1s'}}>
        <img src={present} alt='Brand Presentation' className='branding-img'/>
      </div>

     </div>

{/* ROMA SECTION */}


     

     <div className='parent-container showcase-section'>

      <div className='showcase-gallery'>

       <div ref={addToRefs} className="fade-up showcase-logo-box" style={{transitionDelay: '0.2s'}}>
            
            <img src={roma} alt='roma logo' className = 'showcase-logo'/>
            
        </div>



     


       <div ref={addToRefs} className="fade-up showcase-row" style={{transitionDelay: '0.3s'}}>
            
            <img src={romaBanner} alt='roma banner' className = 'showcase-half-img'/>
            <img src={romaVest} alt='roma logo' className = 'showcase-half-img'/>
        </div>


       <div ref={addToRefs} className="fade-up showcase-row">
            <img src={romaStage} alt='roma logo' className='showcase-full-img'/>
      </div>


      </div>



        <div ref={addToRefs} className="fade-up showcase-text">
            <p>Kaitlyn led the rebranding of the Rural Ontario
Municipal Association in 2025. She presented
and consulted with Board members, designed
concepts through to the finished logo. She
provided a full brand toolkit, including brand
guidelines, templates for social media, and
creative assets for their annual conference where
the new logo was unveiled in 2026.</p>
      </div>


      

    </div>


{/* CSA SECTION */}

    <div className="showcase-wrapper">

      <hr ref={addToRefs} className="fade-up showcase-divider" style={{ transitionDelay: '0.2s' }} />
    
    
    <div className='showcase-section'>

     <div className = 'showcase-gallery'>
            
            <img src={csa} alt='CSA logo showcase-logo' ref={addToRefs} className='fade-up' style={{transitionDelay: '0.2s',width: '400px', position:'relative', padding: '0px', }}/>
            
        
        

    {/* <div className='parent-container' style={{backgroundColor:'#f4f4f3', display:'flex', flexDirection: 'row'}}> */}
     

      <div className='showcase-collage'>

       



     


       <div ref={addToRefs} className="fade-up showcase-col" style={{transitionDelay: '0.3s'}}>
            
            <img src={csaBannerGreen} alt='csaBannerGreen' className='showcase-tall-img'/>
     
        </div>

        <div ref={addToRefs} className="fade-up showcase-col" style={{transitionDelay: '0.4s'}}>
            <img src={csaBanner} alt='csaBanner' className='showcase-stacked-img' />
            <img src={csaTable} alt='csaTable' className='showcase-stacked-img'/>
        </div>


    

      </div>

      </div>



     

        <div ref={addToRefs} className="fade-up showcase-text">
            <p>In 2025, Kaitlyn led a focused brand refresh 
              for the Community Schools Alliance. 
              Working within a streamlined scope, 
              she updated their visual identity 
              and created a range of practical design 
              assets to help the organization maintain 
              a cohesive, professional presence across its communications.</p>
      </div>
      


    </div>

    

    </div>


  





{/* MOTION GRAPHICS SECTION */}

    <div ref={targetRefMotion} className='motion-graphics-section'>
      <div className = 'videos-box'>

       <div ref={addToRefs} className="fade-up video-box" style={{transitionDelay: '0.2s'}}>
            <h1 style={{fontSize: '32px', textAlign: 'left', marginTop: '0'}}>Motion Graphics</h1>
            <p style={{marginRight: '7%'}}>Through video editing and motion design
using tools such as After Effects and Premiere
Pro, Kaitlyn translates intricate concepts into
engaging, high-impact video content that
helps clients tell their stories effectively. 
ombining dynamic pacing, thoughtful typography, 
and clean visual storytelling, she transforms static 
information into polished, accessible animations designed 
to communicate complex messages with clarity.</p>
          </div>

           <div ref={addToRefs} className='fade-up video-box' style ={{marginTop: '5%'}}>
        <iframe
        src={`https://www.youtube.com/embed/wQahfhmsrSE?si=Ss75i_kriqOliiLm`}
        title="Affordable Housing Action Plan"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
       <h3>Affordable Housing Action Plan</h3>
        <p>City of Saint John</p>
      </div>
          </div>
       <div className = 'videos-box'>  

     
      <div ref={addToRefs} className='fade-up video-box'>
      <iframe
        src={`https://www.youtube.com/embed/S3f-eSKyLpA?si=mPrFdsFqDCa8-JDf`}
        title="HCA Climate Change"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
       <h3>Climate Change</h3>
      <p>Hamilton Conservation Authority</p>
      </div>


      <div ref={addToRefs} className='fade-up video-box'>
      <iframe
        src={`https://www.youtube.com/embed/o1O7mTtD8pI?si=wVR0rKNtGMs4CVeF`}
        title="The EORN Gig Project"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
       <h3>The Gig Project</h3>
      <p>Eastern Ontario Regional Network</p>
      </div>
      

      </div>
    
   
   
   
    </div>


    
{/* END SECTION */}
    <div className = 'end-card' style={{backgroundImage: `url(${bgEndGraphic})`}}>
      <img src={logoRev} className='logo-img'></img>

    </div>
    
    

    
   </div>


   
    </>
    

  
   
)
  }
export default App;

