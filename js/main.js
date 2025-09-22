// main JS: uses jQuery and Bootstrap    هذه المكاتب لتنفيذ وظاىف تفعيليه على صفحه الويب
$(function(){
  // Toast example
  var toastEl = document.getElementById('liveToast');//document.getElementById('liveToast') → يجيب العنصر في HTML الذي يمثل الـ Toas
  var toast = new bootstrap.Toast(toastEl);//لـ Toastينشئ نسخة تحكم با

  $('#contactToastBtn').on('click', function(){ //----وظيفة هذا الجزء: عرض رسالة قصيرة عند الضغط على زر.--- tostيتم عرض #contactToastBtn → يتم.عند الضغط على زر
    toast.show();
  });

  // Form validation
  (function () {
    'use strict'
    var forms = document.querySelectorAll('#contactForm')    //
    Array.prototype.slice.call(forms).forEach(function (form) { //يختار كل الفورمات التي لها  ).id="contactForm"
      form.addEventListener('submit', function (event) {       //submiعند محاولة الإرسال
        if (!form.checkValidity()) {//ذا البيانات غير صحيحة → يمنع الإرسال ويوقف أي أحداث أخرى
          event.preventDefault()    //نجاح tostإذا البيانات صحيحة → يمنع الإرسال الفعلي، يعرض 
          event.stopPropagation()
        } else {
          event.preventDefault()
          // show toast on successful submit
          toast.show()
          form.classList.remove('was-validated')
          form.reset()//(reset) ويعيد الفورم للحالة العادي
        }
        form.classList.add('was-validated')//فئة Bootstrap لإظهار حالة الحقول (أخضر / أحمر حسب صحة البيانات).
      }, false)
    })
  })();

  // Image modal preview
  $('#imageModal').on('show.bs.modal', function (e) {
    var src = $(e.relatedTarget).data('src');
    $('#imageModalImg').attr('src', src);
  });

  // Load auth modal content via AJAX (demonstration of Ajax + Modal)
  $('#authModal').on('show.bs.modal', function () {//عند فتح مودال #authModal:
    // load local fragment auth_fragment.html
    $('#authModalContent').load('fragments/auth_fragment.html');//authModalContentيحمّل ويضع داخل العنصauth_fragment.htmlعند الظغط على ملف خارجي
  });

  // Simple fake AJAX login (delegated event because content loaded dynamically)
  $(document).on('submit', '#loginForm', function(e){
    e.preventDefault();//منع الإرسال الفعلي-أخذ القيم من الحقول
    var name = $('#loginName').val();
    var pass = $('#loginPass').val();
    // basic validation
    if(name.length < 3 || pass.length < 4) {// خطاalert خ.ذا قصيرة جدًا → يظهر 
      alert('المدخلات غير صحيحة');
      return;
    }
    // simulate ajax
    setTimeout(function(){//دالة  تستخدم لتأخير تنفيذ كود معين.
      // close modal and show toast
      var modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));//يجيب عنصر المودال من الصفحة
      modal.hide();//bootstrap.Modal.getInstanceيجيب نسخة modelالـ
      toast.show();///بعد غلق المودال، يظهر رساله قصيره Toast
    }, 700);
  });
});
