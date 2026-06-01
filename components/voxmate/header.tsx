"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white">
      <div className="max-w-[68.75rem] mx-auto px-4 md:px-6 lg:px-[10.625rem]">
        <nav className="flex items-center justify-between h-[4.25rem] border-b border-[#F4F5F6]">
          {/* Logo */}
          <div className="flex items-center gap-1">
            <VoxmateLogo />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="#" className="text-sm font-normal text-black hover:opacity-50 active:opacity-30 transition-opacity">
              Solutions
            </Link>
            <Link href="#" className="text-sm font-normal text-black hover:opacity-50 active:opacity-30 transition-opacity">
              Product
            </Link>
            <Link href="#" className="text-sm font-normal text-black hover:opacity-50 active:opacity-30 transition-opacity">
              Support
            </Link>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <Link 
              href="#" 
              className="px-4 py-2 text-sm font-medium text-black hover:opacity-50 active:opacity-30 transition-opacity"
            >
              Sign in
            </Link>
            <Link 
              href="#" 
              className="flex items-center gap-1 px-4 py-2 bg-black text-white text-sm font-semibold rounded hover:bg-black/90 hover:shadow-[0_8px_16px_rgba(0,0,0,0.3)] transition-all"
            >
              <CartIcon />
              <span>Buy now</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-b border-[#F4F5F6] bg-white">
            <div className="flex flex-col gap-4">
              <Link href="#" className="text-sm font-normal text-black px-2 py-2 active:opacity-50 transition-opacity">
                Solutions
              </Link>
              <Link href="#" className="text-sm font-normal text-black px-2 py-2 active:opacity-50 transition-opacity">
                Product
              </Link>
              <Link href="#" className="text-sm font-normal text-black px-2 py-2 active:opacity-50 transition-opacity">
                Support
              </Link>
              <div className="flex flex-col gap-2 mt-2">
                <Link 
                  href="#" 
                  className="px-4 py-2 text-sm font-medium text-black text-center active:opacity-50 transition-opacity"
                >
                  Sign in
                </Link>
                <Link 
                  href="#" 
                  className="flex items-center justify-center gap-1 px-4 py-2 bg-black text-white text-sm font-semibold rounded hover:shadow-[0_8px_16px_rgba(0,0,0,0.3)] transition-all"
                >
                  <CartIcon />
                  <span>Buy now</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

function VoxmateLogo() {
  return (
    <svg width="133" height="32" viewBox="0 0 133 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <mask id="path-1-inside-1_536_335" fill="white">
        <path d="M4.23438 12.0388V8.04077L6.16406 8.04077V12.0388L4.23438 12.0388ZM7.72656 13.8308L7.72656 6.2478L9.65625 6.2478V13.8308L7.72656 13.8308ZM11.2188 12.0388V8.04077L13.1484 8.04077V12.0388L11.2188 12.0388Z"/>
      </mask>
      <path d="M4.23438 12.0388V8.04077L6.16406 8.04077V12.0388L4.23438 12.0388ZM7.72656 13.8308L7.72656 6.2478L9.65625 6.2478V13.8308L7.72656 13.8308ZM11.2188 12.0388V8.04077L13.1484 8.04077V12.0388L11.2188 12.0388Z" fill="black"/>
      <path d="M23.0752 5.57568C23.1454 5.97841 23.2589 6.3672 23.418 6.7417V6.74268C23.7111 7.41172 24.1058 7.9948 24.6016 8.49072C25.0977 8.9867 25.6814 9.38196 26.3506 9.67529H26.3516C26.7257 9.83416 27.1143 9.94689 27.5166 10.0171C27.2042 10.0733 26.8999 10.1557 26.6045 10.2671L26.3506 10.3706C25.6812 10.6549 25.0978 11.0454 24.6016 11.5415C24.1058 12.0374 23.7111 12.6205 23.418 13.2896V13.2905C23.2591 13.6647 23.1454 14.0532 23.0752 14.4556C23.0189 14.1432 22.9376 13.8388 22.8262 13.5435L22.7227 13.2896C22.4385 12.6202 22.0477 12.0375 21.5518 11.5415C21.0556 11.0453 20.4723 10.655 19.8027 10.3706H19.8037C19.429 10.2064 19.0398 10.0896 18.6367 10.0171C19.0394 9.9469 19.4283 9.8343 19.8027 9.67529H19.8037C20.4729 9.38196 21.0558 8.98672 21.5518 8.49072C22.0477 7.99467 22.4385 7.41202 22.7227 6.74268C22.8869 6.36802 23.0027 5.97864 23.0752 5.57568Z" fill="black" stroke="black" strokeWidth="0.173096"/>
      <path d="M28.2246 19.8724L28.1582 20.0092C25.9465 24.5747 21.2745 27.7303 15.8623 27.7562C10.45 27.7303 5.77812 24.5747 3.56641 20.0092L3.5 19.8724L6.46387 18.7943L6.51953 18.9017C8.27191 22.2819 11.7954 24.5972 15.8623 24.6224C19.9291 24.5972 23.4527 22.2818 25.2051 18.9017L25.2607 18.7943L28.2246 19.8724Z" fill="black"/>
      <path d="M28.2246 19.8724L28.1582 20.0092C25.9465 24.5747 21.2745 27.7303 15.8623 27.7562C10.45 27.7303 5.77812 24.5747 3.56641 20.0092L3.5 19.8724L6.46387 18.7943L6.51953 18.9017C8.27191 22.2819 11.7954 24.5972 15.8623 24.6224C19.9291 24.5972 23.4527 22.2818 25.2051 18.9017L25.2607 18.7943L28.2246 19.8724Z" stroke="black"/>
      <text x="36" y="24" fill="black" fontFamily="Urbanist" fontWeight="700" fontSize="24">voxmate</text>
    </svg>
  )
}

function CartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.63672 2.26758H5.09082V4.51758M5.09082 4.51758V10.4494H15.5568L17.3638 4.51758H5.09082Z" stroke="white" strokeWidth="1.05195"/>
      <path d="M5.5 15.9546H7.136" stroke="white" strokeWidth="1.05195"/>
      <path d="M12.863 15.9546H14.5" stroke="white" strokeWidth="1.05195"/>
      <path d="M5.09082 10.6364V13.0909H14.9098" stroke="white" strokeWidth="1.05195"/>
    </svg>
  )
}
