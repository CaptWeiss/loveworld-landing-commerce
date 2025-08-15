import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#0e1033] text-white py-12 mt-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 text-sm">
          <div className="md:col-span-2">
            <h3 className="font-semibold mb-3">Loveworld Department of Commerce</h3>
            <p className="text-white/70">Driving economic growth and empowerment across the nations.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Programs</h4>
            <ul className="space-y-2 text-white/80">
              <li>Export Readiness</li>
              <li>Business Expansion</li>
              <li>Trade & Investment</li>
              <li>Tech Startup Growth</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Initiatives</h4>
            <ul className="space-y-2 text-white/80">
              <li>Market Intelligence Hub</li>
              <li>Business Growth Campaign</li>
              <li>Investment Forum</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Publications</h4>
            <ul className="space-y-2 text-white/80">
              <li>News</li>
              <li>Policy Briefs</li>
              <li>Research Insights</li>
              <li>White Papers</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-10 pt-6 text-white/60 text-xs">
          © {new Date().getFullYear()} Loveworld. All rights reserved.
        </div>
      </div>
    </footer>
  );
}


