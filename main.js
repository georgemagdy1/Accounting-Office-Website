 
        const heroBackgrounds = [
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&h=900&fit=crop&q=80',
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&h=900&fit=crop&q=80',
            'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1600&h=900&fit=crop&q=80',
            'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=1600&h=900&fit=crop&q=80'
        ];

        let uploadedFiles = [];
        let selectedPaymentMethod = null;
        let currentService = null;
        let currentSlide = 0;
        let slideInterval;
        let paymentScreenshot = null;

        window.addEventListener('DOMContentLoaded', function() {
            showSlide(0);
            startAutoSlide();
        });

        function showSlide(index) {
            const slides = document.querySelectorAll('.carousel-slide');
            const dots = document.querySelectorAll('.dot');
            const heroSection = document.querySelector('.hero');
            
            if (!slides.length) return;
            
            if (index >= slides.length) index = 0;
            if (index < 0) index = slides.length - 1;
            
            currentSlide = index;
            
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
            
            if (heroSection && heroBackgrounds[currentSlide]) {
                heroSection.style.backgroundImage = `url('${heroBackgrounds[currentSlide]}')`;
            }
        }

        function changeSlide(direction) {
            currentSlide += direction;
            showSlide(currentSlide);
            resetInterval();
        }

        function goToSlide(index) {
            showSlide(index);
            resetInterval();
        }

        function autoSlide() {
            currentSlide++;
            showSlide(currentSlide);
        }

        function startAutoSlide() {
            slideInterval = setInterval(autoSlide, 5000);
        }

        function resetInterval() {
            clearInterval(slideInterval);
            startAutoSlide();
        }

        const heroSection = document.querySelector('.hero');
        if (heroSection) {
            heroSection.addEventListener('mouseenter', () => {
                clearInterval(slideInterval);
            });

            heroSection.addEventListener('mouseleave', () => {
                startAutoSlide();
            });
        }

        const servicesData = {
            accounting: {
                title: '📊 المحاسبة المالية',
                price: 2000,
                description: 'نقدم خدمات محاسبية متكاملة تشمل إعداد القوائم المالية والتقارير الدورية',
                documents: [
                    'السجل التجاري للشركة',
                    'عقد التأسيس أو النظام الأساسي',
                    'كشوف البنك الشهرية',
                    'الفواتير والمستندات المالية',
                    'عقود الإيجار والمصروفات',
                    'كشف الرواتب والأجور'
                ]
            },
            audit: {
                title: '💼 المراجعة والتدقيق',
                price: 3500,
                description: 'خدمات مراجعة وتدقيق شاملة للحسابات وفقاً للمعايير الدولية',
                documents: [
                    'القوائم المالية للسنوات السابقة',
                    'السجل التجاري',
                    'محاضر اجتماعات مجلس الإدارة',
                    'العقود والاتفاقيات الرئيسية',
                    'كشوف البنوك',
                    'تقارير المخزون',
                    'مستندات الأصول الثابتة'
                ]
            },
            consulting: {
                title: '📈 الاستشارات المالية',
                price: 1500,
                description: 'استشارات مالية متخصصة لتحسين الأداء وزيادة الربحية',
                documents: [
                    'القوائم المالية الحالية',
                    'خطة العمل (إن وجدت)',
                    'تقارير المبيعات والمشتريات',
                    'بيانات التكاليف',
                    'معلومات عن السوق والمنافسين'
                ]
            },
            tax: {
                title: '🧾 الزكاة والضرائب',
                price: 1800,
                description: 'إعداد الإقرارات الضريبية والزكوية والتعامل مع الهيئات الحكومية',
                documents: [
                    'السجل التجاري',
                    'شهادة تسجيل ضريبة القيمة المضافة',
                    'القوائم المالية',
                    'كشوف البنك',
                    'الفواتير والمبيعات',
                    'المشتريات والمصروفات',
                    'الإقرارات السابقة (إن وجدت)'
                ]
            },
            systems: {
                title: '💻 الأنظمة المحاسبية',
                price: 5000,
                description: 'تصميم وتطبيق أنظمة محاسبية إلكترونية متطورة',
                documents: [
                    'وصف للعمليات المحاسبية الحالية',
                    'الهيكل التنظيمي للشركة',
                    'نماذج التقارير المطلوبة',
                    'عدد المستخدمين المتوقع',
                    'متطلبات التكامل مع أنظمة أخرى'
                ]
            },
            payroll: {
                title: '📋 الرواتب والأجور',
                price: 1200,
                description: 'إدارة شاملة لكشوف الرواتب والتأمينات الاجتماعية',
                documents: [
                    'قائمة الموظفين ومعلوماتهم',
                    'عقود العمل',
                    'بيانات الرواتب والبدلات',
                    'رقم التسجيل في التأمينات',
                    'الخصومات والإضافات الشهرية'
                ]
            }
        };

        function showPage(page) {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.getElementById(page + 'Page').classList.add('active');
            window.scrollTo(0, 0);
        }

        function scrollToServices() {
            showPage('home');
            setTimeout(() => {
                document.getElementById('services').scrollIntoView({behavior: 'smooth'});
            }, 100);
        }

        function scrollToContact() {
            showPage('home');
            setTimeout(() => {
                document.getElementById('contact').scrollIntoView({behavior: 'smooth'});
            }, 100);
        }

        function showServiceDetails(serviceId) {
            currentService = servicesData[serviceId];
            const content = document.getElementById('serviceContent');
            
            content.innerHTML = `
                <h2 style="color: #1e3c72; margin-bottom: 1rem;">${currentService.title}</h2>
                <p style="font-size: 1.1rem; margin-bottom: 2rem; line-height: 1.8;">${currentService.description}</p>
                
                <div class="required-docs">
                    <h3>📄 المستندات المطلوبة:</h3>
                    <ul>
                        ${currentService.documents.map(doc => `<li>✓ ${doc}</li>`).join('')}
                    </ul>
                </div>
            `;
            
            document.getElementById('priceDisplay').textContent = currentService.price.toLocaleString() + ' ريال';
            showPage('service');
            
            uploadedFiles = [];
            paymentScreenshot = null;
            selectedPaymentMethod = null;
            document.getElementById('uploadedFiles').innerHTML = '';
            document.getElementById('screenshotPreview').innerHTML = '';
            document.getElementById('serviceForm').reset();
            document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
            document.getElementById('instaPayDetails').style.display = 'none';
            document.getElementById('cashDetails').style.display = 'none';
            document.getElementById('submitButton').disabled = true;
            document.getElementById('successMessage').style.display = 'none';
        }

        document.getElementById('fileInput').addEventListener('change', function(e) {
            const files = Array.from(e.target.files);
            files.forEach(file => {
                uploadedFiles.push(file);
                addFileToList(file);
            });
            e.target.value = '';
            checkFormValidity();
        });

        function addFileToList(file) {
            const fileList = document.getElementById('uploadedFiles');
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.innerHTML = `
                <span>📄 ${file.name}</span>
                <button type="button" onclick="removeFile('${file.name}')">حذف</button>
            `;
            fileList.appendChild(fileItem);
        }

        function removeFile(fileName) {
            uploadedFiles = uploadedFiles.filter(f => f.name !== fileName);
            const fileItems = document.getElementById('uploadedFiles').children;
            Array.from(fileItems).forEach(item => {
                if (item.textContent.includes(fileName)) {
                    item.remove();
                }
            });
            checkFormValidity();
        }

        function selectPayment(method, event) {
            event.stopPropagation();
            selectedPaymentMethod = method;
            document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
            event.currentTarget.classList.add('selected');
            
            const instaPayDetails = document.getElementById('instaPayDetails');
            const cashDetails = document.getElementById('cashDetails');
            
            instaPayDetails.style.display = 'none';
            cashDetails.style.display = 'none';
            
            if (method === 'instapay') {
                instaPayDetails.style.display = 'block';
            } else if (method === 'cash') {
                cashDetails.style.display = 'block';
            }
            
            checkFormValidity();
        }

        document.getElementById('paymentScreenshot').addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                paymentScreenshot = file;
                const preview = document.getElementById('screenshotPreview');
                preview.innerHTML = `
                    <div class="file-item" style="margin-top: 1rem;">
                        <span>📷 ${file.name}</span>
                        <button type="button" onclick="removeScreenshot()">حذف</button>
                    </div>
                `;
                checkFormValidity();
            }
        });

        function removeScreenshot() {
            paymentScreenshot = null;
            document.getElementById('paymentScreenshot').value = '';
            document.getElementById('screenshotPreview').innerHTML = '';
            checkFormValidity();
        }

        function checkFormValidity() {
            const form = document.getElementById('serviceForm');
            const submitButton = document.getElementById('submitButton');
            const hasFiles = uploadedFiles.length > 0;
            const hasPayment = selectedPaymentMethod !== null;
            const formValid = form.checkValidity();
            
            let paymentValid = true;
            if (selectedPaymentMethod === 'instapay') {
                paymentValid = paymentScreenshot !== null;
            }
            
            submitButton.disabled = !(formValid && hasFiles && hasPayment && paymentValid);
        }

        ['name', 'email', 'phone'].forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.addEventListener('input', checkFormValidity);
            }
        });

        document.getElementById('serviceForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                service: currentService.title,
                price: currentService.price,
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                company: document.getElementById('company').value,
                notes: document.getElementById('notes').value,
                uploadedFiles: uploadedFiles.map(f => f.name),
                paymentMethod: selectedPaymentMethod,
                paymentScreenshot: paymentScreenshot ? paymentScreenshot.name : null,
                date: new Date().toLocaleString('ar-SA')
            };

            console.log('طلب خدمة جديد:', formData);
            
            const successMessage = document.getElementById('successMessage');
            successMessage.style.display = 'block';
            
            this.reset();
            uploadedFiles = [];
            paymentScreenshot = null;
            document.getElementById('uploadedFiles').innerHTML = '';
            document.getElementById('screenshotPreview').innerHTML = '';
            selectedPaymentMethod = null;
            document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
            document.getElementById('instaPayDetails').style.display = 'none';
            document.getElementById('cashDetails').style.display = 'none';
            
            window.scrollTo({top: 0, behavior: 'smooth'});
            
            setTimeout(() => {
                successMessage.style.display = 'none';
                showPage('home');
            }, 3000);
        });
  