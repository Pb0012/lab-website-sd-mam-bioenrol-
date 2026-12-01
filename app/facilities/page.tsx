import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Wrench, CheckCircle2, ArrowRight, ShieldCheck, Cpu, Camera } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Lab Facilities & Equipment | BIOENROL · Biological & Environmental Research Laboratory, NIT Durgapur",
  description: "Advanced analytical, adsorption, and bioprocess infrastructure at BIOENROL (Biological & Environmental Research Laboratory), Department of Chemical Engineering, National Institute of Technology Durgapur.",
};

const labGallery = [
  {
    src: "/images/lab/labx-algal-incubator-exterior.jpg",
    title: "LAB-X Illuminated Algal Incubator",
    category: "IMPRINT Flagship Facility",
    caption: "Dual-chamber temperature-controlled (24.0 °C) and photoperiod-regulated algal growth chamber funded under IMPRINT, Govt. of India.",
  },
  {
    src: "/images/lab/algal-incubator-open-chambers.jpg",
    title: "Multi-Tier Microalgal Cultivation Chambers",
    category: "Culture Maintenance",
    caption: "Open interior view of the illuminated incubator housing batch conical flask cultures and agar plates across stainless racks.",
  },
  {
    src: "/images/lab/algal-shaker-incubator-interior.jpg",
    title: "Photoperiod Illumination & Shaker Platform",
    category: "Bioprocess Engineering",
    caption: "Daylight fluorescent tube banks paired with orbital shaker flask clamps and multi-scale Borosil Erlenmeyer vessels.",
  },
  {
    src: "/images/lab/microalgal-culture-racks.jpg",
    title: "Multi-Strain Algal Stock Maintenance",
    category: "Algal Biotechnology",
    caption: "Active maintenance of golden-amber, olive, and dark-green microalgal strains across controlled illumination shelves.",
  },
  {
    src: "/images/lab/borosil-algal-flasks-row.jpg",
    title: "Sub-Culturing & Inoculum Flasks (250 mL)",
    category: "Algal Biotechnology",
    caption: "Uniform 250 mL Borosil borosilicate Erlenmeyer flasks with sterile cotton plugs for axenic microalgal growth kinetics.",
  },
  {
    src: "/images/lab/algal-flask-dense-culture.jpg",
    title: "High-Density Microalgal Biomass Culture",
    category: "Phycoremediation",
    caption: "Close-up of dense chlorophyll-rich microalgal suspension cultivated in 250 mL borosilicate flask for effluent remediation trials.",
  },
  {
    src: "/images/lab/microalgal-flask-closeup-sample.jpg",
    title: "Exponential-Phase Microalgal Sample",
    category: "Strain Screening",
    caption: "100 mL Borosil sample flask showcasing vibrant yellow-green microalgal pigment and healthy cellular suspension.",
  },
  {
    src: "/images/lab/algal-consortia-flasks-plates.jpg",
    title: "Algal-Bacterial Consortia & Plate Assays",
    category: "Consortia Research",
    caption: "Experimental flask sets alongside Parafilm-sealed solid-media Petri dishes inside the growth chamber.",
  },
  {
    src: "/images/lab/algal-petri-plates-illuminated.jpg",
    title: "Solid-Media Isolation & Agar Plates",
    category: "Microbiology",
    caption: "Isolated microalgal and microbial colonies maintained on nutrient agar Petri plates under continuous Diamond lighting.",
  },
  {
    src: "/images/lab/analytical-balance-wensar.jpg",
    title: "WENSAR MAB250 Analytical Balance",
    category: "Analytical Suite",
    caption: "High-precision micro-analytical balance (0.01 mg readability, glass draft shield) for dry cell weight and adsorbent dosing.",
  },
  {
    src: "/images/lab/ultrasonication-equipment.jpg",
    title: "Probe Ultrasonication Equipment",
    category: "Downstream & Processing",
    caption: "Stand-mounted probe ultrasonication system used for microalgal cell disruption, intracellular metabolite/lipid extraction, and adsorbent dispersion.",
  },
  {
    src: "/images/lab/remi-r24-centrifuge.jpg",
    title: "REMI R-24 Research Centrifuge",
    category: "Downstream & Processing",
    caption: "High-speed REMI R-24 laboratory centrifuge with digital RPM readout, timer control, and dynamic braking for rapid microalgal biomass harvesting.",
  },
  {
    src: "/images/lab/thermo-ice3000-aas.jpg",
    title: "Thermo Scientific iCE 3000 Series AAS",
    category: "Analytical Suite",
    caption: "Atomic Absorption Spectrometer equipped with GFS Graphite Furnace and GFS Furnace Autosampler for sub-ppm heavy metal quantification.",
  },
  {
    src: "/images/lab/metrohm-ion-chromatography.jpg",
    title: "Metrohm 930 Compact IC Flex (Ion Chromatography)",
    category: "Analytical Suite",
    caption: "Metrohm 930 Compact IC Flex paired with 945 Professional Detector Vario for high-sensitivity anion/cation profiling (F⁻, NO₃⁻, SO₄²⁻, PO₄³⁻).",
  },
  {
    src: "/images/lab/large-scale-photobioreactor.jpg",
    title: "Large-Scale Photobioreactor (PBR) System",
    category: "Bioprocess Scale-Up",
    caption: "Integrated LAB-X / JRD photobioreactor unit featuring multi-bank light illumination, O₂ controller, chiller cooling, rotameter gas sparging, and enclosed reactor chamber.",
  },
];

const instruments = [
  {
    name: "Large-Scale Photobioreactor (PBR) System",
    application: "Pilot-scale microalgal cultivation, CO₂ sequestration, mass transfer studies, and wastewater phycoremediation",
    specs: "Enclosed hexagonal photobioreactor chamber, 3-bank light controller, stirrer, O₂ controller, chiller & rotameter gas manifold.",
    category: "Algal Cultivation",
    image: "/images/lab/large-scale-photobioreactor.jpg",
  },
  {
    name: "LAB-X Dual-Chamber Algal Incubator",
    application: "Temperature- and photoperiod-controlled microalgal cultivation, strain maintenance, and IMPRINT wastewater trials",
    specs: "Dual illuminated glass chambers, digital temperature controller (24.0 °C setpoint), orbital shaker clamps & multi-tier racks.",
    category: "Algal Cultivation",
    image: "/images/lab/labx-algal-incubator-exterior.jpg",
  },
  {
    name: "Thermo Scientific iCE 3000 Series AAS",
    application: "Sub-ppm heavy metal biosorption and trace elemental analysis (Cr, Pb, Cd, Ni, Hg) in industrial effluents",
    specs: "Dual flame and GFS graphite furnace atomization, automated GFS furnace autosampler, hollow cathode lamp turret.",
    category: "Analytical Suite",
    image: "/images/lab/thermo-ice3000-aas.jpg",
  },
  {
    name: "Metrohm 930 Compact IC Flex (Ion Chromatography)",
    application: "Trace quantification of fluoride, nitrate, nitrite, sulfate, phosphate, and ionic species in groundwater & wastewater",
    specs: "930 Compact IC Flex separation module with 945 Professional Detector Vario conductivity/amperometric detection.",
    category: "Analytical Suite",
    image: "/images/lab/metrohm-ion-chromatography.jpg",
  },
  {
    name: "WENSAR MAB250 High-Precision Analytical Balance",
    application: "Dry cell weight (DCW) gravimetric quantification, media preparation, and trace adsorbent dosing",
    specs: "Max capacity 50g / 220g, Min readability 0.01 mg / 0.1 mg, Class I draft-shielded stainless steel weighing pan.",
    category: "Analytical Suite",
    image: "/images/lab/analytical-balance-wensar.jpg",
  },
  {
    name: "Probe Ultrasonication Equipment",
    application: "Ultrasonic microalgal cell disruption, pigment/lipid extraction, and nanoparticle or adsorbent slurry dispersion",
    specs: "Vertical stand-mounted ultrasonic transducer probe (sonotrode horn) connected to variable-amplitude generator console.",
    category: "Downstream & Processing",
    image: "/images/lab/ultrasonication-equipment.jpg",
  },
  {
    name: "REMI R-24 High-Speed Research Centrifuge",
    application: "Rapid density-based cell separation, microalgal biomass harvesting, and supernatant clarification",
    specs: "Digital RPM indicator & stepless speed regulator, built-in minute timer, independent motor & dynamic brake switches.",
    category: "Downstream Processing",
    image: "/images/lab/remi-r24-centrifuge.jpg",
  },
  {
    name: "Automated Tubular Photobioreactor (PBR)",
    application: "Continuous microalgal cultivation, light path optimization, and kinetic studies",
    specs: "50L working volume, borosilicate glass loops, automated pH & CO2 gas dosing, LED PAR array.",
    category: "Algal Cultivation",
  },
  {
    name: "Flat-Panel Photobioreactor Suite",
    application: "High-density biomass productivity and nutrient starvation stress studies",
    specs: "Multi-channel optical sensors, temperature regulation jacket, sterile air sparger.",
    category: "Algal Cultivation",
  },
  {
    name: "Stirred-Tank Microbial Bioreactor (5L & 10L)",
    application: "Bacterial fermentation, microbial consortia co-culture, and kLa mass transfer testing",
    specs: "Rushton impellers, automated dissolved oxygen control, peristaltic feed pumps, thermal mantle.",
    category: "Bioprocess Engineering",
  },
  {
    name: "High-Performance Liquid Chromatography (HPLC)",
    application: "Quantitative profiling of volatile fatty acids (VFAs), sugars, lipids, and metabolites",
    specs: "Refractive index & UV/Vis detectors, C18 and ion-exchange columns, autosampler.",
    category: "Analytical Suite",
  },
  {
    name: "Total Organic Carbon (TOC) Analyzer",
    application: "Quantification of total carbon, inorganic carbon, and dissolved organic carbon",
    specs: "High-temperature catalytic oxidation (680°C), NDIR detector, liquid autosampler.",
    category: "Analytical Suite",
  },
  {
    name: "Phase-Contrast & Fluorescence Microscopy Station",
    application: "Morphological inspection of symbiotic consortia, cell viability, and lipid staining",
    specs: "Epi-fluorescence illumination, FITC/DAPI filter cubes, 4K digital micro-imaging camera.",
    category: "Microscopy & Imaging",
  },
  {
    name: "Dissolved Oxygen (DO) & Multi-Parameter Sensor Station",
    application: "Real-time quantification of dissolved O2, pH, conductivity, and oxidation-reduction potential",
    specs: "Optical Luminescent DO probes, zero-drift calibration, continuous digital logging.",
    category: "Process Monitoring",
  },
  {
    name: "Hydrothermal Liquefaction (HTL) Batch Reactor",
    application: "Thermochemical conversion of wet microbial biomass into bio-oil and platform chemicals",
    specs: "Hastelloy C-276 construction, 350°C and 200 bar operating limits, magnetic drive stirrer.",
    category: "Bioproducts",
  },
  {
    name: "UV-Vis Double-Beam Spectrophotometer",
    application: "Daily OD680, OD720, total chlorophyll, carotenoids, and nitrate spectrophotometric assay",
    specs: "190–1100 nm wavelength range, 1.0 nm spectral bandwidth, temperature-controlled cuvette holder.",
    category: "Routine Analytics",
  },
  {
    name: "High-Performance Computational Cluster (CFD & Kinetics)",
    application: "Computational fluid dynamics, bioprocess scale-up, and techno-economic modeling",
    specs: "64-core AMD EPYC workstation, 128 GB ECC RAM, licensed MATLAB, DWSIM, and ANSYS Fluent.",
    category: "Emerging Pollutants",
  },
];

export default function FacilitiesPage() {
  return (
    <div className="bg-slate-50 dark:bg-[#090e17] min-h-screen py-20 transition-colors duration-200 relative overflow-hidden">
      {/* Ambient background light orbs */}
      <div className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-emerald-200/40 dark:bg-emerald-950/20 blur-3xl animate-aurora" />
      <div className="pointer-events-none absolute -right-40 top-1/2 h-96 w-96 rounded-full bg-teal-200/35 dark:bg-teal-950/20 blur-3xl animate-aurora" style={{ animationDelay: "-8s" }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header & Comprehensive Laboratory Overview (MATRIX style) */}
        <div className="max-w-4xl mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/90 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-200/80 dark:border-emerald-500/30 shadow-xs backdrop-blur-md">
            <Wrench className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
            <span>Infrastructure & Instrumentation</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#103d32] dark:text-white tracking-tight mb-6">
            Laboratory Facilities & <span className="text-gradient-emerald">Equipment</span>
          </h1>
          <div className="p-6 sm:p-8 rounded-2xl glossy-card glossy-sheen text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base space-y-4">
            <p>
              Our laboratory houses advanced <strong>flat-panel and tubular photobioreactors</strong>, complemented by stirred-tank and airlift microbial fermentation systems for precise evaluation of algal-bacterial growth kinetics, mass transfer coefficients, and pollutant removal.
            </p>
            <p>
              In addition, we are equipped with sophisticated analytical instrumentation, including <strong>Atomic Absorption Spectroscopy (AAS)</strong>, <strong>High-Performance Liquid Chromatography (HPLC)</strong>, <strong>Total Organic Carbon (TOC) analyzer</strong>, and <strong>fluorescence microscopy</strong>, along with several other high-end facilities that enable comprehensive qualitative and quantitative analysis relevant to chemical engineering and biotechnology research.
            </p>
          </div>
        </div>

        {/* Equipment Cards Grid (MATRIX Lab style) */}
        <div className="mb-20">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 border-b border-slate-200/80 dark:border-slate-800 pb-3 flex items-center justify-between gap-2">
            <span>List of Major Equipment & Instrumentation</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-normal shrink-0">{instruments.length} Instruments</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {instruments.map((inst, index) => (
              <div
                key={index}
                className="glossy-card hover-glow rounded-2xl overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {"image" in inst && inst.image && (
                    <div className="relative h-48 overflow-hidden bg-slate-200 dark:bg-slate-800 border-b border-slate-200/60 dark:border-slate-800">
                      <img
                        src={inst.image}
                        alt={inst.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />
                    </div>
                  )}

                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-100/70 dark:bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-200/60 dark:border-emerald-500/30">
                        {inst.category}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        #{index + 1 < 10 ? `0${index + 1}` : index + 1}
                      </span>
                    </div>

                    <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2 leading-snug group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                      {inst.name}
                    </h3>

                    <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold mb-3">
                      {inst.application}
                    </p>

                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4 bg-white/70 dark:bg-[#131b2e] p-3 rounded-xl border border-white/80 dark:border-slate-800 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]">
                      <strong className="text-slate-800 dark:text-slate-200">Specifications:</strong> {inst.specs}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Operational & Calibrated</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real Laboratory & Experimental Gallery */}
        <div className="mb-20">
          <div className="mb-8 border-b border-slate-200/80 dark:border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400 mb-1.5">
                <Camera size={14} />
                <span>Inside BIOENROL · NIT Durgapur</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Laboratory & Experimental Gallery
              </h2>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {labGallery.length} Photographs · Algal Cultures, Incubators & Instrumentation
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {labGallery.map((photo) => (
              <div
                key={photo.src}
                className="glossy-card hover-glow rounded-2xl overflow-hidden flex flex-col group"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent pointer-events-none" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 dark:bg-[#09131c]/90 text-[10px] font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-300 border border-white/80 dark:border-emerald-500/30 backdrop-blur-md shadow-xs">
                    {photo.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1.5 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Action Navigation (MATRIX style) */}
        <div className="p-8 rounded-2xl bg-slate-900 dark:bg-[#070b12] text-white flex flex-wrap items-center justify-between gap-6 shadow-xl border border-slate-800 dark:border-emerald-500/20">
          <div>
            <h3 className="text-xl font-bold mb-1">Need Equipment Access or Collaboration?</h3>
            <p className="text-xs text-slate-300">
              Our facilities are accessible for sponsored research, interdisciplinary academic testing, and student projects.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" className="border-slate-700 text-slate-200 hover:bg-slate-800 text-xs" asChild>
              <Link href="/members">Meet the Team</Link>
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs" asChild>
              <Link href="/open-positions">Join Our Lab</Link>
            </Button>
            <Button variant="outline" className="border-emerald-500 text-emerald-400 hover:bg-emerald-950 text-xs" asChild>
              <Link href="/">Go to Home</Link>
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
