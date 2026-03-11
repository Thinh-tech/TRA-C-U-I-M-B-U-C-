/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, MapPin, Users, Building2, ChevronRight, Calendar, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { votingData } from './data';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) return votingData;

    const lowerSearch = searchTerm.toLowerCase();
    
    return votingData.map(unit => {
      const isUnitMatch = unit.unit.toLowerCase().includes(lowerSearch) || 
                          unit.areas.toLowerCase().includes(lowerSearch);
      
      const filteredLocations = unit.locations.filter(loc => 
        loc.id.toLowerCase().includes(lowerSearch) ||
        loc.voters.toLowerCase().includes(lowerSearch) ||
        loc.place.toLowerCase().includes(lowerSearch)
      );

      if (isUnitMatch || filteredLocations.length > 0) {
        return {
          ...unit,
          locations: isUnitMatch ? unit.locations : filteredLocations
        };
      }
      return null;
    }).filter(Boolean) as typeof votingData;
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 selection:bg-red-200 selection:text-red-900 flex flex-col">
      {/* Header */}
      <header className="relative bg-gradient-to-br from-red-800 via-red-700 to-red-600 text-white overflow-hidden shadow-xl">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-8 text-center sm:text-left">
            <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white rounded-full flex items-center justify-center shadow-2xl border-4 border-white/30 p-2 flex-shrink-0 backdrop-blur-sm transition-transform hover:scale-105 duration-300">
              <img 
                src="https://upload.wikimedia.org/wikipedia/vi/0/09/Huy_Hi%E1%BB%87u_%C4%90o%C3%A0n.png" 
                alt="Đoàn TNCS Hồ Chí Minh" 
                className="w-full h-full object-contain drop-shadow-sm"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-1 mt-2 sm:mt-0">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-semibold tracking-wider uppercase mb-3 text-yellow-100">
                <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
                Nhiệm kỳ 2026 - 2031
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight uppercase text-transparent bg-clip-text bg-gradient-to-r from-white to-red-100 drop-shadow-sm mb-2">
                Tra cứu điểm bầu cử
              </h1>
              <p className="text-red-100/90 text-sm sm:text-base font-medium max-w-xl mx-auto sm:mx-0 mb-4">
                Đại biểu HĐND Phường Sa Đéc. Nhập thông tin để tìm kiếm nhanh địa điểm bỏ phiếu của bạn.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-6 text-sm font-medium text-white/95 bg-black/15 w-fit mx-auto sm:mx-0 px-4 py-2.5 rounded-xl backdrop-blur-sm border border-white/10 shadow-inner">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-yellow-300" />
                  <span>Chủ Nhật, 15/06/2026</span>
                </div>
                <div className="hidden sm:block w-px h-4 bg-white/20"></div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-yellow-300" />
                  <span>07:00 - 19:00</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative max-w-2xl mx-auto sm:mx-0 z-10">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-4 border-0 rounded-2xl leading-5 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-yellow-400/50 sm:text-base shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300"
              placeholder="Nhập tên khóm, tổ, hoặc địa điểm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex-grow w-full -mt-6 relative z-10">
        <AnimatePresence mode="popLayout">
          {filteredData.length > 0 ? (
            filteredData.map((unit, index) => (
              <motion.div
                key={unit.unit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="mb-10"
              >
                <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-3">
                  <div>
                    <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2.5">
                      <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-red-100 text-red-600">
                        <Building2 className="w-4 h-4" />
                      </span>
                      {unit.unit}
                    </h2>
                    <p className="text-sm text-slate-500 mt-1.5 ml-10 font-medium">{unit.areas}</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
                  {unit.locations.map((loc) => (
                    <div 
                      key={loc.id} 
                      className="bg-white rounded-2xl p-5 sm:p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-red-500 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      <div className="flex justify-between items-start mb-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-100">
                          {loc.id}
                        </span>
                        <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                          <Users className="w-3.5 h-3.5 text-slate-400" />
                          {loc.count}
                        </span>
                      </div>
                      
                      <div className="space-y-4 flex-grow flex flex-col">
                        <div className="flex-grow">
                          <p className="text-sm sm:text-base font-medium text-slate-700 leading-relaxed">
                            {loc.voters}
                          </p>
                        </div>
                        
                        <div className="flex items-start gap-3 pt-4 border-t border-slate-100 mt-auto">
                          <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 group-hover:bg-red-100 transition-colors">
                            <MapPin className="w-4 h-4 text-red-600" />
                          </div>
                          <div>
                            <p className="text-[11px] text-slate-400 mb-0.5 uppercase tracking-wider font-bold">Địa điểm bỏ phiếu</p>
                            <p className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors">
                              {loc.place}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 px-4 bg-white rounded-3xl shadow-sm border border-slate-100"
            >
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-5">
                <Search className="w-10 h-10 text-slate-300" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Không tìm thấy kết quả</h3>
              <p className="text-slate-500 max-w-sm mx-auto">Vui lòng kiểm tra lại từ khóa hoặc thử tìm kiếm với tên khóm, tổ khác (ví dụ: Khóm 1, Trường mầm non...).</p>
              <button 
                onClick={() => setSearchTerm('')}
                className="mt-6 px-6 py-2 bg-red-50 text-red-600 font-semibold rounded-full hover:bg-red-100 transition-colors"
              >
                Xóa tìm kiếm
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 text-center mt-auto w-full border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <h4 className="text-lg font-bold text-white mb-2 tracking-wide">
              CỬ TRI HÃY TÍCH CỰC ĐI BẦU CỬ!
            </h4>
            <p className="text-sm text-slate-400 max-w-lg mx-auto leading-relaxed">
              Vui lòng kiểm tra kỹ thông tin Tổ Nhân dân tự quản và Khóm để đến đúng điểm bỏ phiếu.
            </p>
          </div>
          
          <div className="pt-8 border-t border-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <img 
                src="https://upload.wikimedia.org/wikipedia/vi/0/09/Huy_Hi%E1%BB%87u_%C4%90o%C3%A0n.png" 
                alt="Đoàn TNCS Hồ Chí Minh" 
                className="w-6 h-6 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all"
                referrerPolicy="no-referrer"
              />
              <span className="text-xs font-medium text-slate-500">Đoàn Phường Sa Đéc</span>
            </div>
            <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-800/50 rounded-full text-xs font-medium text-slate-400 hover:bg-slate-800 transition-colors">
              <span>Phát triển bởi</span>
              <span className="text-white font-bold">Lê Phước Thịnh</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
