import { useState } from "react";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import AtGlance from "@/components/AtGlance";
import LearningExperience from "@/components/LearningExperience";
import CareerOpportunities from "@/components/CareerOpportunities";
import AlumniSuccess from "@/components/AlumniSuccess";
import CourseSelection from "@/components/CourseSelection";
import BootcampCourses from "@/components/BootcampCourses";
import Instructors from "@/components/Instructors";
import BootcampOutcomes from "@/components/BootcampOutcomes";
import AdmissionsProcess from "@/components/AdmissionsProcess";
import Footer from "@/components/Footer";
import RequestInfoModal from "@/components/RequestInfoModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="uta">
      {/* Top Bar */}
      <div className="top-bar-area">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="left-info">
              <ul className="flex items-center space-x-6">
                <li>
                  <a href="tel:8176786072" className="flex items-center text-sm text-gray-600 hover:text-primary" data-testid="phone-link-top">
                    <i className="fas fa-phone mr-2"></i>
                    Speak with an admissions advisor: (817) 678-6072
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Header onRequestInfo={openModal} />
      <main id="main_content">
        <HeroBanner onRequestInfo={openModal} />
        <AtGlance />
        <LearningExperience />
        <CareerOpportunities />
        <AlumniSuccess />
        <CourseSelection />
        <BootcampCourses />
        <Instructors onRequestInfo={openModal} />
        <BootcampOutcomes onRequestInfo={openModal} />
        <AdmissionsProcess />
      </main>
      <Footer />
      <RequestInfoModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}
