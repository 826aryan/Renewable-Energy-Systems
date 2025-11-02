import React, { useState } from 'react';
import { Sun, Wind, Droplets, ChevronRight, Zap, Leaf, Activity } from 'lucide-react';

const RenewableEnergyPortfolio = () => {
  const [currentPage, setCurrentPage] = useState('welcome');

  const activities = [
    {
      id: 'activity1',
      title: 'Rooftop Solar PV System',
      subtitle: 'Harnessing Sunlight for Clean Energy',
      icon: <Sun className="w-12 h-12" />,
      color: 'from-yellow-400 to-orange-500',
      image: '/assets/rooftop-solar.png',
      explanation: `
        <div class="space-y-4">
          <p><strong class="text-orange-600">Source of Energy:</strong> The system harnesses solar radiation from the sun through photovoltaic panels mounted on rooftops. Each panel contains silicon-based cells that generate direct current (DC) electricity when exposed to sunlight.</p>

          <p><strong class="text-orange-600">Conversion Process:</strong> Solar panels convert photons into electrical energy through the photovoltaic effect. The DC power flows through a charge controller that regulates voltage and prevents battery overcharging. An inverter then converts DC to alternating current (AC) suitable for household appliances.</p>

          <p><strong class="text-orange-600">Output/Utilization:</strong> The system produces clean AC electricity ranging from 1-10 kW for residential applications. Excess energy can be stored in batteries or fed back to the grid through net metering, providing energy independence and reduced electricity bills.</p>

          <p><strong class="text-orange-600">Real-world Application:</strong> Rooftop solar systems are widely deployed in urban and suburban areas, with India targeting 40 GW of rooftop solar capacity by 2026. They're particularly effective in reducing peak demand, lowering carbon footprint, and providing energy security for homes and small businesses.</p>
        </div>
      `
    },
    {
      id: 'activity2',
      title: 'Hybrid Solar–Wind System',
      subtitle: 'Combining Dual Renewable Sources',
      icon: <Wind className="w-12 h-12" />,
      color: 'from-blue-400 to-cyan-500',
      image: '/assets/solar-hybrid.png',
      explanation: `
        <div class="space-y-4">
          <p><strong class="text-cyan-600">Source of Energy:</strong> This hybrid system combines two complementary renewable sources - solar energy during daytime and wind energy available throughout day and night. The dual-source approach ensures more consistent power generation, as wind often blows stronger during evenings when solar output decreases.</p>

          <p><strong class="text-cyan-600">Conversion Process:</strong> Solar panels generate DC electricity directly, while the wind turbine produces AC power that's rectified to DC. A hybrid charge controller intelligently manages power from both sources, optimizing battery charging and preventing conflicts. The combined DC power is stored in deep-cycle batteries before being inverted to AC for consumption.</p>

          <p><strong class="text-cyan-600">Output/Utilization:</strong> The system typically generates 3-15 kW combined capacity, providing reliable 24/7 power supply. The complementary nature of solar and wind resources increases overall system efficiency by 30-40% compared to single-source systems, ensuring consistent power availability.</p>

          <p><strong class="text-cyan-600">Real-world Application:</strong> Hybrid systems are ideal for remote telecommunications towers, island communities, agricultural farms, and off-grid installations where grid connectivity is unavailable. They're increasingly used in coastal and hilly regions of India where both solar and wind resources are abundant, providing reliable power for rural electrification projects.</p>
        </div>
      `
    },
    {
      id: 'activity3',
      title: 'Solar-Powered Irrigation Pump',
      subtitle: 'Sustainable Water Solutions for Agriculture',
      icon: <Droplets className="w-12 h-12" />,
      color: 'from-green-400 to-emerald-500',
      image: '/assets/solar-irrigation.png',
      explanation: `
        <div class="space-y-4">
          <p><strong class="text-emerald-600">Source of Energy:</strong> The system utilizes solar photovoltaic panels to generate electricity directly from sunlight. Typically, arrays of 1-10 kW capacity are installed near the irrigation site, eliminating dependence on diesel generators or grid electricity for agricultural water pumping.</p>

          <p><strong class="text-emerald-600">Conversion Process:</strong> Solar panels generate DC electricity which is regulated by an MPPT (Maximum Power Point Tracking) controller to extract maximum power under varying sunlight conditions. A Variable Frequency Drive (VFD) or motor controller adjusts pump speed dynamically based on available solar power, ensuring efficient operation throughout the day without battery storage.</p>

          <p><strong class="text-emerald-600">Output/Utilization:</strong> The system pumps water from wells, borewells, or water bodies directly during sunshine hours. Water is either used immediately for irrigation or stored in elevated tanks for use during non-sunny periods. Typical systems can pump 30,000-100,000 liters per day depending on capacity and sunlight availability.</p>

          <p><strong class="text-emerald-600">Real-world Application:</strong> Solar irrigation pumps are revolutionizing Indian agriculture under the PM-KUSUM scheme, with over 2 million installations targeted. They reduce operational costs by 80-90% compared to diesel pumps, provide energy independence to farmers, and enable cultivation in remote areas. These systems are particularly beneficial for drip and sprinkler irrigation, promoting water conservation alongside clean energy use.</p>
        </div>
      `
    }
  ];

  const WelcomePage = () => (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-8 md:p-12">
      <div className="w-full">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-block mb-6">
            <div className="bg-white/20 backdrop-blur-lg rounded-full p-6 inline-block">
              <Zap className="w-20 h-20 text-white" />
            </div>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg">
            Renewable Energy Systems
          </h1>
          <p className="text-2xl text-white/90 mb-2">Portfolio Assignment</p>
          <p className="text-lg text-white/80">Exploring Sustainable Energy Solutions</p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {activities.map((activity, index) => (
            <div
              key={activity.id}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105 cursor-pointer border border-white/20"
              onClick={() => setCurrentPage(activity.id)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`bg-gradient-to-br ${activity.color} rounded-xl p-4 inline-block mb-4`}>
                {activity.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{activity.title}</h3>
              <p className="text-white/80 text-sm mb-4">{activity.subtitle}</p>
              <button className="flex items-center text-white font-semibold hover:gap-3 transition-all duration-300 gap-2">
                Explore <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">3</div>
              <div className="text-white/80">Energy Systems</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">100%</div>
              <div className="text-white/80">Renewable</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">♾️</div>
              <div className="text-white/80">Sustainable</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-white/80">
          <p>Submitted by: [Sudhir Singh RA23110290100062]</p>
          <p className="text-sm mt-2">October 2025</p>
        </div>
      </div>
    </div>
  );

  const ActivityPage = ({ activity }) => (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8 md:p-12">
      <div className="w-full">
        {/* Back Button */}
        <button
          onClick={() => setCurrentPage('welcome')}
          className="mb-6 flex items-center gap-2 text-white/80 hover:text-white transition-all duration-300 hover:gap-3"
        >
          <ChevronRight className="w-5 h-5 rotate-180" />
          Back to Home
        </button>

        {/* Header Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 mb-8 border border-white/20">
          <div className="flex items-center gap-6">
            <div className={`bg-gradient-to-br ${activity.color} rounded-2xl p-6`}>
              {activity.icon}
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                {activity.title}
              </h1>
              <p className="text-xl text-white/80">{activity.subtitle}</p>
            </div>
          </div>
        </div>

        {/* Block Diagram Section (now image) */}
        <div className="bg-white rounded-3xl p-8 mb-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <Activity className={`w-8 h-8 text-transparent bg-clip-text bg-gradient-to-r ${activity.color}`} />
            <h2 className="text-3xl font-bold text-gray-800">System Architecture</h2>
          </div>
          <div className="flex justify-center">
            <img
              src={activity.image}
              alt={`${activity.title} diagram`}
              className="rounded-2xl shadow-xl w-full max-w-3xl border border-gray-200"
            />
          </div>
        </div>

        {/* Explanation Section */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <Leaf className={`w-8 h-8 text-transparent bg-clip-text bg-gradient-to-r ${activity.color}`} />
            <h2 className="text-3xl font-bold text-gray-800">Detailed Explanation</h2>
          </div>
          <div
            className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: activity.explanation }}
          />
        </div>

        {/* Navigation to Other Activities */}
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {activities.map((act) => (
            <button
              key={act.id}
              onClick={() => setCurrentPage(act.id)}
              className={`p-4 rounded-xl transition-all duration-300 ${
                act.id === activity.id
                  ? 'bg-white/20 border-2 border-white'
                  : 'bg-white/10 hover:bg-white/20 border-2 border-white/20'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`bg-gradient-to-br ${act.color} rounded-lg p-2`}>
                  {React.cloneElement(act.icon, { className: 'w-6 h-6' })}
                </div>
                <span className="text-white font-semibold text-sm">{act.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  if (currentPage === 'welcome') {
    return <WelcomePage />;
  }

  const currentActivity = activities.find((a) => a.id === currentPage);
  return <ActivityPage activity={currentActivity} />;
};

export default RenewableEnergyPortfolio;
