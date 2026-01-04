import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import axiosWrapper from "../utils/AxiosWrapper";
import CustomButton from "../components/CustomButton";
import { FiUser, FiMail, FiLock, FiPhone, FiBook, FiMapPin, FiCalendar, FiDroplet, FiHome, FiUsers } from "react-icons/fi";
import { MdCheckCircle } from "react-icons/md";

const StudentRegister = () => {
  const navigate = useNavigate();
  const [branches, setBranches] = useState([]);

  useEffect(() => {
    fetchBranches();
  }, []);

  const fetchBranches = async () => {
    try {
      const response = await axiosWrapper.get("/branch/public");
      if (response.data.success) {
        setBranches(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching branches:", error);
      toast.error("Failed to load branches");
    }
  };

  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    enrollmentNo: "",
    email: "",
    password: "",
    phone: "",
    semester: "",
    branchId: "",
    gender: "",
    dob: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
    bloodGroup: "",
    emergencyContact: {
      name: "",
      relationship: "",
      phone: "",
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("emergencyContact.")) {
      const field = name.split(".")[1];
      setFormData({
        ...formData,
        emergencyContact: {
          ...formData.emergencyContact,
          [field]: value,
        },
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.middleName || !formData.branchId || !formData.enrollmentNo) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error("Please enter a valid email");
      return;
    }

    if (formData.password.length < 8) {
      toast.error("Password must be at least 8 characters long");
      return;
    }

    try {
      const response = await axiosWrapper.post("/student/self-register", formData);
      toast.success(response.data.message);
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center px-4 py-8">
      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px) rotateX(15deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) rotateX(0deg);
          }
        }
        @keyframes orbitIcon {
          0% {
            transform: translateX(0) translateY(0) rotateZ(0deg) scale(1);
            filter: drop-shadow(0 0 4px rgba(59, 130, 246, 0.3));
          }
          25% {
            transform: translateX(8px) translateY(-8px) rotateZ(90deg) scale(1.1);
            filter: drop-shadow(0 0 12px rgba(59, 130, 246, 0.6));
          }
          50% {
            transform: translateX(0) translateY(-12px) rotateZ(180deg) scale(1.2);
            filter: drop-shadow(0 0 20px rgba(59, 130, 246, 0.8));
          }
          75% {
            transform: translateX(-8px) translateY(-8px) rotateZ(270deg) scale(1.1);
            filter: drop-shadow(0 0 12px rgba(59, 130, 246, 0.6));
          }
          100% {
            transform: translateX(0) translateY(0) rotateZ(360deg) scale(1);
            filter: drop-shadow(0 0 4px rgba(59, 130, 246, 0.3));
          }
        }
        @keyframes neon3D {
          0%, 100% {
            filter: drop-shadow(0 0 5px rgba(59, 130, 246, 0.5)) drop-shadow(0 0 10px rgba(99, 102, 241, 0.3));
            transform: translateZ(0);
          }
          50% {
            filter: drop-shadow(0 0 15px rgba(59, 130, 246, 0.8)) drop-shadow(0 0 25px rgba(99, 102, 241, 0.6));
            transform: translateZ(5px);
          }
        }
        @keyframes waveShake {
          0% { transform: translateX(0) translateY(0); }
          10% { transform: translateX(-1px) translateY(-1px); }
          20% { transform: translateX(1px) translateY(1px); }
          30% { transform: translateX(-1px) translateY(1px); }
          40% { transform: translateX(1px) translateY(-1px); }
          50% { transform: translateX(-1px) translateY(0); }
          60% { transform: translateX(1px) translateY(0); }
          70% { transform: translateX(-1px) translateY(-1px); }
          80% { transform: translateX(0) translateY(1px); }
          90% { transform: translateX(1px) translateY(0); }
          100% { transform: translateX(0) translateY(0); }
        }

        @keyframes morphShift {
          0% {
            border-radius: 10px;
          }
          25% {
            border-radius: 15px 5px 15px 5px;
          }
          50% {
            border-radius: 5px 15px 5px 15px;
          }
          75% {
            border-radius: 15px 5px 15px 5px;
          }
          100% {
            border-radius: 10px;
          }
        }
        @keyframes particleFlip {
          0% {
            transform: perspective(600px) rotateX(0) rotateY(0) scale(1);
            opacity: 1;
          }
          50% {
            transform: perspective(600px) rotateX(180deg) rotateY(180deg) scale(1.05);
            opacity: 0.8;
          }
          100% {
            transform: perspective(600px) rotateX(360deg) rotateY(360deg) scale(1);
            opacity: 1;
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes floatingIcon {
          0%, 100% {
            transform: translateY(0px) rotateY(0deg);
          }
          50% {
            transform: translateY(-8px) rotateY(180deg);
          }
        }
        @keyframes cardFlip {
          0% {
            transform: perspective(1000px) rotateX(0deg) rotateY(0deg);
          }
          50% {
            transform: perspective(1000px) rotateX(2deg) rotateY(-2deg);
          }
          100% {
            transform: perspective(1000px) rotateX(0deg) rotateY(0deg);
          }
        }
        @keyframes inputPulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4);
          }
          50% {
            box-shadow: 0 0 0 8px rgba(59, 130, 246, 0);
          }
        }
        @keyframes fieldSlide {
          0% {
            opacity: 0;
            transform: translateX(-20px) translateZ(0);
          }
          100% {
            opacity: 1;
            transform: translateX(0) translateZ(0);
          }
        }
        @keyframes buttonGlow {
          0% {
            box-shadow: 0 0 5px rgba(59, 130, 246, 0.5);
          }
          50% {
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
          }
          100% {
            box-shadow: 0 0 5px rgba(59, 130, 246, 0.5);
          }
        }
        @keyframes float3D {
          0%, 100% {
            transform: translateY(0px) translateZ(0px) rotateX(0deg);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          }
          25% {
            transform: translateY(-15px) translateZ(20px) rotateX(1deg);
            box-shadow: 0 20px 40px rgba(59, 130, 246, 0.15);
          }
          50% {
            transform: translateY(-8px) translateZ(40px) rotateX(2deg) rotateY(2deg);
            box-shadow: 0 25px 50px rgba(59, 130, 246, 0.2);
          }
          75% {
            transform: translateY(-12px) translateZ(20px) rotateX(1deg) rotateY(-2deg);
            box-shadow: 0 20px 40px rgba(59, 130, 246, 0.15);
          }
        }
        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }
        @keyframes rotateIn3D {
          0% {
            opacity: 0;
            transform: perspective(1200px) rotateX(90deg) rotateY(-20deg) translateZ(0);
          }
          100% {
            opacity: 1;
            transform: perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0);
          }
        }
        @keyframes pulseGlow {
          0%, 100% {
            filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.4));
          }
          50% {
            filter: drop-shadow(0 0 20px rgba(59, 130, 246, 0.8));
          }
        }
        .animate-slide-up {
          animation: slideInUp 0.6s ease-out, float3D 6s ease-in-out infinite 0.8s;
          perspective: 1200px;
          transform-style: preserve-3d;
          backface-visibility: hidden;
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out, pulseGlow 3s ease-in-out infinite 1s;
        }
        .animate-floating {
          animation: floatingIcon 3s ease-in-out infinite;
        }
        .animate-card-flip {
          animation: cardFlip 4s ease-in-out infinite;
        }
        .animate-orbit {
          animation: orbitIcon 4s linear infinite;
        }
        .animate-neon {
          animation: neon3D 2s ease-in-out infinite;
        }
        .animate-morph {
          animation: morphShift 6s ease-in-out infinite;
        }
        .input-focus-icon {
          transition: all 0.3s ease;
          filter: drop-shadow(0 0 4px rgba(59, 130, 246, 0.3));
        }
        .input-focus-icon:hover {
          filter: drop-shadow(0 0 12px rgba(59, 130, 246, 0.8));
          transform: scale(1.2) rotateZ(360deg) translateZ(15px);
          animation: particleFlip 0.8s ease-out;
        }
        .input-focus:focus ~ .input-focus-icon {
          color: #3b82f6;
          transform: scale(1.25) rotateZ(20deg) translateZ(12px);
          filter: drop-shadow(0 0 15px rgba(59, 130, 246, 1));
          animation: orbitIcon 3s linear infinite;
        }
        .form-field {
          animation: fieldSlide 0.6s ease-out;
          perspective: 1000px;
          transform-style: preserve-3d;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .form-field:hover {
          transform: translateZ(15px) rotateX(-3deg) rotateY(2deg);
        }
        .form-field:nth-child(1) { animation-delay: 0.1s; }
        .form-field:nth-child(2) { animation-delay: 0.2s; }
        .form-field:nth-child(3) { animation-delay: 0.3s; }
        .form-field:nth-child(4) { animation-delay: 0.4s; }
        .form-field:nth-child(5) { animation-delay: 0.5s; }
        .form-field:nth-child(6) { animation-delay: 0.6s; }
        .form-field:nth-child(7) { animation-delay: 0.7s; }
        .form-field:nth-child(8) { animation-delay: 0.8s; }
        input, select, textarea {
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          transform: translateZ(0);
          will-change: transform;
          background: linear-gradient(135deg, rgba(255,255,255,0.8), rgba(248, 249, 250, 0.9));
        }
        input:hover, select:hover, textarea:hover {
          transform: translateZ(5px) scale(1.005);
          box-shadow: 0 8px 24px rgba(59, 130, 246, 0.12);
        }
        input:focus, select:focus, textarea:focus {
          animation: inputPulse 1.5s infinite, waveShake 0.4s ease-out;
          transform: translateZ(8px) scale(1.01);
          filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.4));
          background: linear-gradient(135deg, rgba(255,255,255,0.95), rgba(248, 249, 250, 1));
          outline: none;
          border-color: #3b82f6;
        }
        .submit-btn {
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          transform-style: preserve-3d;
          perspective: 1200px;
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
          position: relative;
          overflow: hidden;
        }
        .submit-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transition: left 0.5s;
        }
        .submit-btn:hover::before {
          left: 100%;
        }
        .submit-btn:hover {
          animation: buttonGlow 1s ease-in-out infinite;
          transform: translateZ(12px) scale(1.03) rotateX(-2deg);
          filter: drop-shadow(0 8px 20px rgba(59, 130, 246, 0.5));
          box-shadow: 0 15px 40px rgba(59, 130, 246, 0.3), inset 0 -2px 5px rgba(0,0,0,0.1);
        }
        .submit-btn:active {
          transform: translateZ(3px) scale(0.98);
        }
      `}</style>
      
      <div className="w-full max-w-3xl animate-slide-up">
        {/* Header with Icon */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-4 rounded-full shadow-lg transform hover:scale-110 transition-transform duration-300 animate-floating"
                 style={{transformStyle: 'preserve-3d'}}>
              <FiUser className="text-4xl text-white" style={{filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.3))'}} />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2 animate-card-flip">
            Student Registration
          </h1>
          <p className="text-gray-600 text-sm">Join our college management system</p>
        </div>

        <form
          className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-8 space-y-6 animate-fade-in"
          onSubmit={handleSubmit}
          style={{perspective: '1000px'}}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* First Name */}
            <div className="form-field">
              <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
                <FiUser className="text-blue-500" /> First Name *
              </label>
              <input
                type="text"
                name="firstName"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-md"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="John"
              />
            </div>

            {/* Middle Name */}
            <div className="form-field">
              <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
                <FiUser className="text-blue-500" /> Middle Name *
              </label>
              <input
                type="text"
                name="middleName"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-md"
                value={formData.middleName}
                onChange={handleChange}
                placeholder="Michael"
              />
            </div>

            {/* Last Name */}
            <div className="form-field">
              <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
                <FiUser className="text-blue-500" /> Last Name *
              </label>
              <input
                type="text"
                name="lastName"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-md"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Doe"
              />
            </div>

            {/* Enrollment Number */}
            <div className="form-field">
              <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
                <FiBook className="text-blue-500" /> Enrollment Number *
              </label>
              <input
                type="text"
                name="enrollmentNo"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-md"
                value={formData.enrollmentNo}
                onChange={handleChange}
                placeholder="e.g. E25273735500001"
              />
            </div>

            {/* Email */}
            <div className="form-field">
              <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
                <FiMail className="text-blue-500" /> Email *
              </label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-md"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
              />
            </div>

            {/* Password */}
            <div className="form-field">
              <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
                <FiLock className="text-blue-500" /> Password *
              </label>
              <input
                type="password"
                name="password"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-md"
                value={formData.password}
                onChange={handleChange}
                placeholder="Min. 8 characters"
              />
            </div>
            {/* Phone */}
            <div className="form-field">
              <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
                <FiPhone className="text-blue-500" /> Phone
              </label>
              <input
                type="tel"
                name="phone"
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-md"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>

            {/* Semester */}
            <div className="form-field">
              <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
                <FiBook className="text-blue-500" /> Semester
              </label>
              <input
                type="number"
                name="semester"
                min="1"
                max="8"
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.semester}
                onChange={handleChange}
                placeholder="Select semester"
              />
            </div>
            {/* Branch */}
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
                <FiBook className="text-blue-500" /> Branch *
              </label>
              <select
                name="branchId"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.branchId}
                onChange={handleChange}
              >
                <option value="">Select Branch</option>
                {branches.map((branch) => (
                  <option key={branch._id} value={branch._id}>
                    {branch.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Gender */}
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
                <FiUsers className="text-blue-500" /> Gender
              </label>
              <select
                name="gender"
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            {/* Date of Birth */}
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
                <FiCalendar className="text-blue-500" /> Date of Birth
              </label>
              <input
                type="date"
                name="dob"
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.dob}
                onChange={handleChange}
              />
            </div>

            {/* Blood Group */}
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
                <FiDroplet className="text-red-500" /> Blood Group
              </label>
              <select
                name="bloodGroup"
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.bloodGroup}
                onChange={handleChange}
              >
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
          </div>

          {/* Address Section */}
          <div>
            <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
              <FiHome className="text-blue-500" /> Address
            </label>
            <textarea
              name="address"
              rows="3"
              className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your full address"
            ></textarea>
          </div>

          {/* Location Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* City */}
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
                <FiMapPin className="text-blue-500" size={16} /> City
              </label>
              <input
                type="text"
                name="city"
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.city}
                onChange={handleChange}
                placeholder="Your city"
              />
            </div>

            {/* State */}
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
                <FiMapPin className="text-blue-500" size={16} /> State
              </label>
              <input
                type="text"
                name="state"
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.state}
                onChange={handleChange}
                placeholder="Your state"
              />
            </div>

            {/* Pincode */}
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2 flex items-center gap-2">
                <FiMapPin className="text-blue-500" size={16} /> Pincode
              </label>
              <input
                type="text"
                name="pincode"
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.pincode}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2">
                Country
              </label>
              <input
                type="text"
                name="country"
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.country}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2">
                Blood Group
              </label>
              <select
                name="bloodGroup"
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.bloodGroup}
                onChange={handleChange}
              >
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-medium text-gray-800 mb-4">Emergency Contact</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-gray-800 text-sm font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="emergencyContact.name"
                  className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.emergencyContact.name}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-gray-800 text-sm font-medium mb-2">
                  Relationship
                </label>
                <input
                  type="text"
                  name="emergencyContact.relationship"
                  className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.emergencyContact.relationship}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-gray-800 text-sm font-medium mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  name="emergencyContact.phone"
                  className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.emergencyContact.phone}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Footer with Login Link and Submit Button */}
          <div className="flex justify-between items-center pt-8 border-t border-gray-200">
            <Link
              className="text-sm text-blue-600 hover:text-blue-700 hover:underline transition-colors flex items-center gap-1"
              to="/"
            >
              ← Already have an account? Login
            </Link>
            <CustomButton
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2.5 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 shadow-lg"
            >
              <MdCheckCircle size={18} />
              Register
            </CustomButton>
          </div>
        </form>
      </div>
      <Toaster position="bottom-center" />
    </div>
  );
};

export default StudentRegister;