import React from 'react';
import {
  InboxOutlined,
  EnvironmentOutlined,
  ShoppingOutlined
} from "@ant-design/icons";


const OrderStage = () => {
  const stages = [
    {
      icon: <InboxOutlined className="w-16 h-16 text-green-600" />,
      title: "Browse Our Delicious Range Of Freshly Prepared Snacks And Pick Your Favorites In Just A Few Clicks.",
      label: "SNACK",
      isPackage: true
    },
    {
      icon: <EnvironmentOutlined className="w-20 h-20 text-white" />,
      title: "Stay Updated In Real Time As We Prepare And Dispatch Your Order To Your Doorstep.",
      label: "TRACK YOUR ORDER",
      isTracking: true
    },
    {
      icon: <ShoppingOutlined className="w-16 h-16 text-green-600" />,
      title: "Receive Your Snack Fresh And On Time—Ready To Enjoy, Hassle-Free And Convenient.",
      label: "Click & Collect",
      isBag: true
    }
  ];

  return (
    <div className="bg-gradient-to-br from-amber-50 via-green-50 to-teal-50 py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative">
          {/* Dashed connector lines */}
          <div className="hidden md:block absolute top-20 left-0 right-0 h-1 border-t-2 border-dashed border-green-400 z-0" 
               style={{ width: '85%', margin: '0 auto' }}>
          </div>

          {stages.map((stage, index) => (
            <div key={index} className="flex flex-col items-center text-center flex-1 z-10 relative">
              {/* Icon Container */}
              <div className="mb-6 relative">
                {stage.isPackage && (
                  <div className="relative">
                    {/* Snack packet illustration */}
                    <div className="w-32 h-40 bg-white border-4 border-black rounded-t-3xl rounded-b-lg relative overflow-hidden shadow-lg transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                      <div className="absolute top-0 left-0 right-0 h-3 bg-black"></div>
                      <div className="absolute top-3 left-0 right-0 h-2 bg-gray-800"></div>
                      <div className="flex items-center justify-center h-full">
                        <span className="text-green-600 font-bold text-2xl px-4 py-2 bg-white/80 rounded">
                          {stage.label}
                        </span>
                      </div>
                    </div>
                    {/* Dashed arrow */}
                    <div className="absolute -right-20 top-1/2 transform -translate-y-1/2 hidden md:block">
                      <svg width="80" height="40" className="text-green-500">
                        <defs>
                          <marker id="arrowhead1" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                            <polygon points="0 0, 10 3, 0 6" fill="currentColor" />
                          </marker>
                        </defs>
                        <path d="M 0 20 Q 40 10, 70 20" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="5,5" markerEnd="url(#arrowhead1)" />
                      </svg>
                    </div>
                  </div>
                )}

                {stage.isTracking && (
                  <div className="relative">
                    {/* Tracking pin with shadow */}
                    <div className="relative inline-block">
                      <div className="w-32 h-32 bg-green-600 rounded-full flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-300">
                        <div className="absolute inset-4 bg-green-700 rounded-full flex items-center justify-center">
                          <div className="w-16 h-16 bg-white rounded-lg transform rotate-45 flex items-center justify-center shadow-inner">
                            <div className="w-12 h-12 bg-green-100 rounded transform -rotate-45"></div>
                          </div>
                        </div>
                      </div>
                      {/* Pin pointer */}
                      <div className="absolute left-1/2 -bottom-4 transform -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-16 border-l-transparent border-r-transparent border-t-green-600">
                        <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-green-600 rounded-full"></div>
                      </div>
                      {/* Shadow */}
                      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-20 h-4 bg-black/20 rounded-full blur-md"></div>
                    </div>
                    {/* Dashed arrow */}
                    <div className="absolute -right-20 top-1/2 transform -translate-y-1/2 hidden md:block">
                      <svg width="80" height="40" className="text-green-500">
                        <defs>
                          <marker id="arrowhead2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                            <polygon points="0 0, 10 3, 0 6" fill="currentColor" />
                          </marker>
                        </defs>
                        <path d="M 0 20 Q 40 10, 70 20" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="5,5" markerEnd="url(#arrowhead2)" />
                      </svg>
                    </div>
                  </div>
                )}

                {stage.isBag && (
                  <div className="relative">
                    {/* Shopping bag illustration */}
                    <div className="w-32 h-36 relative transform rotate-6 hover:rotate-0 transition-transform duration-300">
                      {/* Bag body */}
                      <div className="w-full h-28 bg-white border-4 border-green-600 rounded-b-xl relative shadow-lg">
                        <div className="absolute top-0 left-0 right-0 h-8 bg-green-600"></div>
                        {/* Handles */}
                        <div className="absolute -top-4 left-6 w-8 h-12 border-4 border-green-600 rounded-t-full bg-transparent"></div>
                        <div className="absolute -top-4 right-6 w-8 h-12 border-4 border-green-600 rounded-t-full bg-transparent"></div>
                        {/* Click & Collect label */}
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-3 py-1 rounded text-xs font-semibold whitespace-nowrap">
                          {stage.label}
                        </div>
                      </div>
                      {/* Hand cursor indicator */}
                      <div className="absolute -bottom-6 -right-6 text-green-600">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M13.5 1.5L19.5 7.5L15 12L17 14L19.5 11.5L21 13L18.5 15.5L21 18L19.5 19.5L17 17L15 19L12.5 16.5L8 21H2L7 16L13.5 1.5Z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Description Text */}
              <p className="text-green-700 font-medium text-sm md:text-base leading-relaxed max-w-xs">
                {stage.title}
              </p>

              {/* Label for tracking stage */}
              {stage.isTracking && (
                <div className="mt-4 text-green-800 font-bold text-xs uppercase tracking-wider">
                  {stage.label}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderStage;