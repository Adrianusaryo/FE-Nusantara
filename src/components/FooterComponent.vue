<template>
  <footer class="footer-nusantara">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-md-4 text-center text-md-start mb-4 mb-md-0">
          <h2 class="footer-logo">Nusantara<span>Bersatu</span></h2>
        </div>

        <div class="col-md-4 text-center mb-4 mb-md-0">
          <p class="footer-tagline">“Menjaga Tradisi, Merayakan Rasa”</p>
        </div>

        <div class="col-md-4 text-center text-md-end">
          <div class="social-links">
            <a href="#"><i class="fa-brands fa-instagram"></i></a>
            <a href="#"><i class="fa-brands fa-facebook"></i></a>
            <a href="#"><i class="fa-brands fa-whatsapp"></i></a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="divider-full"></div>
        <p class="copyright">
          &copy; {{ new Date().getFullYear() }} Nusantara. Seluruh Hak Cipta Dilindungi.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-nusantara {
  background-color: #f2eee5; /* Sedikit lebih gelap dari bg utama untuk kontras */
  padding: 80px 0 30px 0;
  border-top: 1px solid #d1c7bc;
}

.footer-logo {
  font-family: 'Crimson Pro', serif;
  font-weight: 700;
  font-size: 1.5rem;
  letter-spacing: 1px;
  color: #2b2621;
  margin: 0;
}

.footer-logo span {
  color: #8a7b6a;
  font-weight: 400;
}

.footer-tagline {
  font-family: 'Crimson Pro', serif;
  font-style: italic;
  font-size: 1.2rem;
  color: #5a4d41;
  margin: 0;
}

.social-links a {
  color: #2b2621;
  font-size: 1.2rem;
  margin-left: 20px;
  transition: color 0.3s ease;
}

.social-links a:hover {
  color: #8a7b6a;
}

.footer-bottom {
  margin-top: 50px;
  text-align: center;
}

.divider-full {
  width: 100%;
  height: 1px;
  background-color: #d1c7bc;
  margin-bottom: 25px;
}

.copyright {
  font-size: 0.75rem;
  text-transform: capitalize;
  letter-spacing: 1px;
  color: #8a7b6a;
  font-weight: 600;
}

@media (max-width: 767px) {
  .social-links a {
    margin: 0 10px;
  }
}
</style>
