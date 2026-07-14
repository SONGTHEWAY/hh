/**
 * 하스카프 베리 농장 홈페이지 - 메인 스크립트
 * 작성일: 2026-07-14
 * 주요 기능: 설정 변수 모듈화, 아코디언 FAQ, 성분 차트 애니메이션, 모바일 내비게이션 토글
 */

// 1. 아웃링크 및 중요 연락처 설정 변수 (사용자가 손쉽게 수정 가능하도록 최상단에 배치)
const CONFIG = {
  // 카카오톡 오픈채팅 주소 (실제 카카오톡 오픈채팅 링크)
  KAKAO_TALK_URL: 'https://open.kakao.com/o/suR7LYDi',
  
  // 스마트스토어 혹은 외부 쇼핑몰 주소 (교체 가능)
  STORE_URL: 'https://smartstore.naver.com/example-haskap',
  
  // 전화 연결 번호 (하이픈 포함하여 다이얼러 연동)
  PHONE_NUMBER: '010-7161-7719',
  
  // 농장 지도 검색 링크 (구글 지도, 네이버 지도 등)
  MAP_URL: 'https://map.naver.com/v5/search/%EA%B0%95%EC%9B%90%EB%8F%85%EB%B3%84%EC%9E%90%EC%B9%98%EB%8F%85%20%ED%8F%89%EC%B0%BD%EA%B5%B0%20%EB%8C%80%EA%B4%80%EB%A0%B9%EB%A9%B4%20%EB%B9%84%EC%95%88%EA%B8%B8%20298'
};

document.addEventListener('DOMContentLoaded', () => {
  // 설정 정보 링크 바인딩
  bindConfigLinks();
  
  // 모바일 메뉴 토글
  initMobileMenu();
  
  // FAQ 아코디언 구현
  initAccordion();
  
  // 성분 비교 차트 애니메이션 (Intersection Observer 활용)
  initChartAnimation();
  
  // 스크롤 시 페이드인 애니메이션 적용
  initScrollAnimations();
  
  // 헤더 스크롤 효과
  initHeaderScroll();
});

/**
 * CONFIG 설정값들을 HTML 링크 요소들에 동적으로 매핑합니다.
 */
function bindConfigLinks() {
  // 카카오톡 오픈채팅 링크 연동
  const kakaoLinks = document.querySelectorAll('.link-kakao');
  kakaoLinks.forEach(link => {
    link.href = CONFIG.KAKAO_TALK_URL;
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });

  // 쇼핑몰 바로가기 링크 연동
  const storeLinks = document.querySelectorAll('.link-store');
  storeLinks.forEach(link => {
    link.href = CONFIG.STORE_URL;
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });

  // 전화걸기 링크 연동
  const callLinks = document.querySelectorAll('.link-call');
  callLinks.forEach(link => {
    link.href = `tel:${CONFIG.PHONE_NUMBER.replace(/[^0-9]/g, '')}`;
  });

  // 지도 주소 링크 연동
  const mapLinks = document.querySelectorAll('.link-map');
  mapLinks.forEach(link => {
    link.href = CONFIG.MAP_URL;
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });

  // 대표 전화 텍스트 노출
  const phoneTexts = document.querySelectorAll('.text-phone');
  phoneTexts.forEach(el => {
    el.textContent = CONFIG.PHONE_NUMBER;
  });
}

/**
 * 모바일 토글 메뉴 제어
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-item');

  if (!toggleBtn || !navMenu) return;

  // 메뉴 버튼 클릭 토글
  toggleBtn.addEventListener('click', () => {
    toggleBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // 링크 클릭 시 메뉴 닫기
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleBtn.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

/**
 * FAQ 아코디언 메뉴 제어 (높이값 부드럽게 계산하여 슬라이딩 효과 적용)
 */
function initAccordion() {
  const headers = document.querySelectorAll('.accordion-header');

  headers.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const collapse = header.nextElementSibling;
      const isActive = item.classList.contains('active');

      // 기존 열려있는 아코디언들 전부 닫기 (아코디언 단일 개방 옵션)
      document.querySelectorAll('.accordion-item').forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.accordion-collapse').style.maxHeight = null;
        }
      });

      // 현재 아코디언 상태 전환
      if (!isActive) {
        item.classList.add('active');
        collapse.style.maxHeight = collapse.scrollHeight + "px";
      } else {
        item.classList.remove('active');
        collapse.style.maxHeight = null;
      }
    });
  });
}

/**
 * 성분 비교 그래프가 화면에 보일 때 애니메이션 채우기
 */
function initChartAnimation() {
  const chartSection = document.querySelector('.chart-container');
  const fills = document.querySelectorAll('.chart-bar-fill');

  if (!chartSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // 요소가 노출되면 각 데이터셋의 퍼센테이지에 맞추어 width 조절
        fills.forEach(fill => {
          const val = fill.getAttribute('data-percent');
          fill.style.width = val + '%';
        });
        // 한 번 실행된 후 옵저버 해제
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  observer.observe(chartSection);
}

/**
 * 스크롤 시 화면에 나타나는 페이드 업 애니메이션 제어
 */
function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-up');

  if (fadeElements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // 한 번 노출되면 애니메이션 고정
      }
    });
  }, { threshold: 0.1 });

  fadeElements.forEach(el => observer.observe(el));
}

/**
 * 스크롤 위치 감지하여 헤더 섀도우 효과 추가
 */
function initHeaderScroll() {
  const header = document.querySelector('header');
  
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}
