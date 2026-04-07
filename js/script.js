// 语言包
const lang = {
    zh: {
        home: '首页',
        about: '关于我们',
        services: '服务项目',
        advantages: '核心优势',
        partners: '合作伙伴',
        news: '新闻动态',
        contact: '联系我们',
        hero_title: '专业跨境物流解决方案',
        hero_subtitle: '连接全球，通达世界。我们提供高效、可靠的国际快递和空运服务，与全球顶级物流巨头合作，为您的跨境业务保驾护航。',
        contact_btn: '立即咨询',
        services_btn: '了解服务',
        stat_years: '年行业经验',
        stat_countries: '服务国家',
        stat_clients: '服务客户',
        stat_satisfaction: '客户满意度%',
        about_title: '关于悦斐舜',
        about_intro: '悦斐舜跨境物流（深圳）有限公司是一家专业的国际物流服务提供商，致力于为全球客户提供高效、可靠的跨境物流解决方案。公司成立于2010年，总部位于深圳，在全球主要城市设有分支机构。',
        about_mission: '我们的使命是通过创新的物流技术和优质的服务，帮助客户降低物流成本，提高物流效率，实现全球业务的无缝连接。',
        feature_global: '全球网络',
        feature_global_desc: '覆盖全球200+国家和地区的物流网络',
        feature_fast: '快速响应',
        feature_fast_desc: '24小时客户服务，快速响应需求',
        feature_secure: '安全保障',
        feature_secure_desc: '全程货物追踪，确保货物安全',
        about_image_alt: '物流服务场景',
        services_title: '我们的服务',
        service_express: '国际快递',
        service_express_desc: '与UPS、DHL、FedEx等国际快递巨头合作，提供全球范围内的快速配送服务，时效稳定，价格优惠。',
        express_feature_1: '全球200+国家配送',
        express_feature_2: '3-7天快速送达',
        express_feature_3: '实时物流追踪',
        service_air: '空运服务',
        service_air_desc: '提供高效的国际空运服务，确保您的货物快速安全到达目的地，适合时效要求高的货物。',
        air_feature_1: '直飞航班优先',
        air_feature_2: '舱位保障',
        air_feature_3: '清关协助',
        service_ocean: '海运服务',
        service_ocean_desc: '提供整柜海运服务，适合大批量货物运输，成本效益高，适合不急于时效的货物。',
        ocean_feature_1: '整柜/拼箱服务',
        ocean_feature_2: '门到门配送',
        ocean_feature_3: '价格透明',
        service_customs: '清关服务',
        service_customs_desc: '专业的清关团队，确保您的货物顺利通过海关检查，提供一站式清关解决方案。',
        customs_feature_1: '专业报关团队',
        customs_feature_2: '熟悉各国法规',
        customs_feature_3: '快速通关',
        service_warehouse: '仓储服务',
        service_warehouse_desc: '提供专业的仓储管理服务，包括货物存储、分拣、包装等一站式仓储解决方案。',
        warehouse_feature_1: '智能仓储系统',
        warehouse_feature_2: '库存管理',
        warehouse_feature_3: '订单处理',
        service_insurance: '保险服务',
        service_insurance_desc: '为您的货物提供全程保险保障，确保货物运输过程中的安全，让您无后顾之忧。',
        insurance_feature_1: '全程保险覆盖',
        insurance_feature_2: '快速理赔',
        insurance_feature_3: '灵活保险方案',
        advantages_title: '核心优势',
        advantage_1_title: '价格优势',
        advantage_1_desc: '与全球顶级物流公司深度合作，获得优惠价格，让利给客户',
        advantage_2_title: '时效保障',
        advantage_2_desc: '专业的物流团队，确保货物按时送达，提供时效承诺',
        advantage_3_title: '专业服务',
        advantage_3_desc: '15年行业经验，专业团队提供一对一服务',
        advantage_4_title: '技术领先',
        advantage_4_desc: '先进的物流管理系统，实时追踪货物状态',
        advantage_5_title: '全球网络',
        advantage_5_desc: '覆盖全球200+国家，无论货物去哪里都能送达',
        advantage_6_title: '客户至上',
        advantage_6_desc: '24小时客户服务，随时解决您的问题',
        partners_title: '合作伙伴',
        partner_ups_desc: '全球最大的快递承运商',
        partner_dhl_desc: '国际快递领导者',
        partner_fedex_desc: '快速可靠的物流服务',
        partner_tnt_desc: '欧洲物流专家',
        partner_ems_desc: '中国邮政特快专递',
        partner_aramex_desc: '中东物流专家',
        news_title: '新闻动态',
        news_1_title: '悦斐舜物流荣获2025年度最佳物流服务商奖',
        news_1_desc: '在近日举行的2025年度物流行业颁奖典礼上，悦斐舜跨境物流凭借优质的服务和良好的口碑，荣获"最佳物流服务商"奖项。',
        news_2_title: '公司新增东南亚航线，服务范围进一步扩大',
        news_2_desc: '为进一步扩大服务范围，悦斐舜物流新增多条东南亚航线，包括新加坡、马来西亚、泰国等国家，为客户提供更多选择。',
        news_3_title: '春节物流服务安排通知',
        news_3_desc: '春节期间，悦斐舜物流将正常营业，部分服务可能会有调整，请客户提前安排物流计划，感谢您的理解与支持。',
        read_more: '阅读更多',
        contact_title: '联系我们',
        contact_address_title: '公司地址',
        contact_address: '深圳市南山区科技园南区深大产学研基地A栋8楼',
        contact_phone_title: '联系电话',
        contact_phone: '+86 755-12345678',
        contact_mobile: '+86 138-8888-8888',
        contact_email_title: '电子邮箱',
        contact_email: 'info@yuefeishun.com',
        contact_sales: 'sales@yuefeishun.com',
        contact_hours_title: '营业时间',
        contact_hours: '周一至周五：9:00-18:00',
        contact_weekend: '周六周日：10:00-16:00',
        social_title: '关注我们',
        social_wechat: '微信',
        social_webchat: 'Webchat',
        social_tiktok: 'Tiktok',
        social_whatsapp: 'WhatsApp',
        social_facebook: 'Facebook',
        footer_slogan: '连接全球，通达世界',
        footer_quick_links: '快速链接',
        footer_home: '首页',
        footer_about: '关于我们',
        footer_services: '服务项目',
        footer_contact: '联系我们',
        footer_services_title: '我们的服务',
        footer_service_express: '国际快递',
        footer_service_air: '空运服务',
        footer_service_ocean: '海运服务',
        footer_service_customs: '清关服务',
        footer_newsletter: '订阅我们',
        footer_newsletter_desc: '订阅我们的新闻通讯，获取最新物流资讯',
        subscribe_btn: '订阅',
        footer_copyright: '© 2026 悦斐舜跨境物流(深圳)有限公司. 保留所有权利.',
        footer_privacy: '隐私政策',
        footer_terms: '使用条款',
        email_placeholder: '您的邮箱地址'
    },
    en: {
        home: 'Home',
        about: 'About Us',
        services: 'Services',
        advantages: 'Advantages',
        partners: 'Partners',
        news: 'News',
        contact: 'Contact',
        hero_title: 'Professional Cross-Border Logistics Solutions',
        hero_subtitle: 'Connecting the world, reaching everywhere. We provide efficient and reliable international express and air freight services, partnering with global top logistics giants to safeguard your cross-border business.',
        contact_btn: 'Contact Now',
        services_btn: 'Learn More',
        stat_years: 'Years Experience',
        stat_countries: 'Countries Served',
        stat_clients: 'Clients Served',
        stat_satisfaction: 'Customer Satisfaction%',
        about_title: 'About YueFeiShun',
        about_intro: 'YueFeiShun Cross-Border Logistics (Shenzhen) Co., Ltd. is a professional international logistics service provider dedicated to providing efficient and reliable cross-border logistics solutions for global customers. Established in 2010, headquartered in Shenzhen, with branches in major cities worldwide.',
        about_mission: 'Our mission is to help customers reduce logistics costs, improve logistics efficiency, and achieve seamless connection of global business through innovative logistics technology and quality services.',
        feature_global: 'Global Network',
        feature_global_desc: 'Logistics network covering 200+ countries and regions',
        feature_fast: 'Fast Response',
        feature_fast_desc: '24-hour customer service, rapid response to needs',
        feature_secure: 'Security Guarantee',
        feature_secure_desc: 'Full cargo tracking to ensure cargo safety',
        about_image_alt: 'Logistics Service Scene',
        services_title: 'Our Services',
        service_express: 'International Express',
        service_express_desc: 'Partnering with UPS, DHL, FedEx and other international express giants to provide fast delivery services worldwide, stable delivery time, preferential prices.',
        express_feature_1: 'Delivery to 200+ countries',
        express_feature_2: '3-7 days fast delivery',
        express_feature_3: 'Real-time logistics tracking',
        service_air: 'Air Freight',
        service_air_desc: 'Providing efficient international air freight services to ensure your goods arrive at their destination quickly and safely, suitable for time-sensitive cargo.',
        air_feature_1: 'Priority direct flights',
        air_feature_2: 'Space guarantee',
        air_feature_3: 'Customs assistance',
        service_ocean: 'Ocean Freight',
        service_ocean_desc: 'Providing full container ocean freight services, suitable for large-volume cargo transportation, cost-effective, suitable for non-urgent cargo.',
        ocean_feature_1: 'FCL/LCL services',
        ocean_feature_2: 'Door-to-door delivery',
        ocean_feature_3: 'Transparent pricing',
        service_customs: 'Customs Clearance',
        service_customs_desc: 'Professional customs clearance team to ensure your goods pass through customs inspection smoothly, providing one-stop customs clearance solutions.',
        customs_feature_1: 'Professional customs declaration team',
        customs_feature_2: 'Familiar with regulations of various countries',
        customs_feature_3: 'Fast customs clearance',
        service_warehouse: 'Warehousing Services',
        service_warehouse_desc: 'Providing professional warehouse management services, including cargo storage, sorting, packaging and other one-stop warehouse solutions.',
        warehouse_feature_1: 'Smart warehouse system',
        warehouse_feature_2: 'Inventory management',
        warehouse_feature_3: 'Order processing',
        service_insurance: 'Insurance Services',
        service_insurance_desc: 'Providing full insurance coverage for your goods to ensure safety during transportation, giving you peace of mind.',
        insurance_feature_1: 'Full insurance coverage',
        insurance_feature_2: 'Fast claims',
        insurance_feature_3: 'Flexible insurance plans',
        advantages_title: 'Core Advantages',
        advantage_1_title: 'Price Advantage',
        advantage_1_desc: 'Deep cooperation with global top logistics companies to obtain preferential prices and benefit customers',
        advantage_2_title: 'Time Guarantee',
        advantage_2_desc: 'Professional logistics team to ensure on-time delivery, providing time commitment',
        advantage_3_title: 'Professional Service',
        advantage_3_desc: '15 years of industry experience, professional team providing one-on-one service',
        advantage_4_title: 'Technology Leadership',
        advantage_4_desc: 'Advanced logistics management system, real-time cargo tracking',
        advantage_5_title: 'Global Network',
        advantage_5_desc: 'Covering 200+ countries, delivering goods wherever they need to go',
        advantage_6_title: 'Customer First',
        advantage_6_desc: '24-hour customer service, solving your problems anytime',
        partners_title: 'Partners',
        partner_ups_desc: 'World\'s largest express carrier',
        partner_dhl_desc: 'International express leader',
        partner_fedex_desc: 'Fast and reliable logistics services',
        partner_tnt_desc: 'European logistics expert',
        partner_ems_desc: 'China Post Express',
        partner_aramex_desc: 'Middle East logistics expert',
        news_title: 'News',
        news_1_title: 'YueFeiShun Logistics Wins 2025 Best Logistics Service Provider Award',
        news_1_desc: 'At the recent 2025 Logistics Industry Awards Ceremony, YueFeiShun Cross-Border Logistics won the "Best Logistics Service Provider" award for its quality service and good reputation.',
        news_2_title: 'Company Adds Southeast Asia Routes, Further Expanding Service Range',
        news_2_desc: 'To further expand the service range, YueFeiShun Logistics has added multiple Southeast Asia routes, including Singapore, Malaysia, Thailand and other countries, providing more choices for customers.',
        news_3_title: 'Spring Festival Logistics Service Arrangement Notice',
        news_3_desc: 'During the Spring Festival, YueFeiShun Logistics will operate normally, some services may be adjusted. Please arrange logistics plans in advance. Thank you for your understanding and support.',
        read_more: 'Read More',
        contact_title: 'Contact Us',
        contact_address_title: 'Company Address',
        contact_address: '8th Floor, Building A, Shenzhen University Industry-University-Research Base, Nanshan Science Park, Shenzhen',
        contact_phone_title: 'Phone Number',
        contact_phone: '+86 755-12345678',
        contact_mobile: '+86 138-8888-8888',
        contact_email_title: 'Email',
        contact_email: 'info@yuefeishun.com',
        contact_sales: 'sales@yuefeishun.com',
        contact_hours_title: 'Business Hours',
        contact_hours: 'Monday to Friday: 9:00-18:00',
        contact_weekend: 'Saturday Sunday: 10:00-16:00',
        social_title: 'Follow Us',
        social_wechat: 'WeChat',
        social_webchat: 'Webchat',
        social_tiktok: 'TikTok',
        social_whatsapp: 'WhatsApp',
        social_facebook: 'Facebook',
        footer_slogan: 'Connecting the World',
        footer_quick_links: 'Quick Links',
        footer_home: 'Home',
        footer_about: 'About Us',
        footer_services: 'Services',
        footer_contact: 'Contact',
        footer_services_title: 'Our Services',
        footer_service_express: 'International Express',
        footer_service_air: 'Air Freight',
        footer_service_ocean: 'Ocean Freight',
        footer_service_customs: 'Customs Clearance',
        footer_newsletter: 'Subscribe',
        footer_newsletter_desc: 'Subscribe to our newsletter for the latest logistics news',
        subscribe_btn: 'Subscribe',
        footer_copyright: '© 2026 YueFeiShun Cross-Border Logistics (Shenzhen) Co., Ltd. All rights reserved.',
        footer_privacy: 'Privacy Policy',
        footer_terms: 'Terms of Use',
        email_placeholder: 'Your email address'
    }
};

// 当前语言
let currentLang = 'zh';

// 切换语言
function changeLang(langCode) {
    currentLang = langCode;
    const elements = document.querySelectorAll('[data-lang]');
    elements.forEach(element => {
        const key = element.getAttribute('data-lang');
        // 将连字符转换为下划线以匹配语言包中的键名
        const convertedKey = key.replace(/-/g, '_');
        if (lang[langCode][convertedKey]) {
            element.textContent = lang[langCode][convertedKey];
        }
    });
    
    // 更新输入框placeholder
    const inputElements = document.querySelectorAll('[data-placeholder]');
    inputElements.forEach(element => {
        const key = element.getAttribute('data-placeholder');
        const convertedKey = key.replace(/-/g, '_');
        if (lang[langCode][convertedKey]) {
            element.placeholder = lang[langCode][convertedKey];
        }
    });
    
    // 更新语言按钮状态
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.lang-btn[data-lang="${langCode}"]`).classList.add('active');
}

// 响应式导航
function initResponsiveNav() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
    
    // 点击导航链接后关闭移动端菜单
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
}

// 导航栏滚动效果
function initNavScroll() {
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// 滚动动画
function initScrollReveal() {
    const elements = document.querySelectorAll('.scroll-reveal');
    
    function checkScroll() {
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', checkScroll);
    checkScroll();
}

// 数字动画
function initNumberAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    function animateNumber(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                element.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString();
            }
        }, 16);
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(number => {
        observer.observe(number);
    });
}

// 平滑滚动
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 回到顶部按钮
function initBackToTop() {
    const backToTop = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 活跃导航链接
function initActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// 初始化
function init() {
    // 初始化语言切换
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const langCode = btn.getAttribute('data-lang');
            changeLang(langCode);
        });
    });
    
    // 初始化响应式导航
    initResponsiveNav();
    
    // 初始化滚动动画
    initScrollReveal();
    
    // 初始化导航栏滚动效果
    initNavScroll();
    
    // 初始化数字动画
    initNumberAnimation();
    
    // 初始化平滑滚动
    initSmoothScroll();
    
    // 初始化回到顶部按钮
    initBackToTop();
    
    // 初始化活跃导航链接
    initActiveNavLink();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);