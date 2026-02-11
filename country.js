async function getData() {
    const promise = await fetch('data.json')
    const data = await promise.json()
    const filt = data
    function updatePage(){
        let html = ''
    data.forEach(element => {
        html += `<article data-product-name="${element.alpha2Code}" class="country-card">
      <img 
        src="${element.flags.svg}" 
        alt="Germany flag"
        class="country-flag"
      />

      <div class="country-info">
        <h2 class="country-name">${element.name}</h2>
        <p><strong>Population:</strong>${element.population}</p>
        <p><strong>Region:</strong> ${element.region}</p>
        <p><strong>Capital:</strong>${element.capital}</p>
      </div>
    </article>`
    });
    document.querySelector('.countries').innerHTML = html
}
updatePage()
const searchInput = document.querySelector('.Search')
const countryCards = document.querySelectorAll(".country-card");
function showCountry() {
    const value = searchInput.value.toLowerCase();
    const result = data.filter(object => object.name.toLowerCase().includes(value))
    console.log(result)
    return result;
}
searchInput.addEventListener('input',()=>{
    const res =  showCountry();
    let html = ''
    res.forEach((e)=>{
        html+=`<article data-product-name="${e.alpha2Code}" class="country-card">
      <img 
        src="${e.flags.svg}" 
        alt="Germany flag"
        class="country-flag"
      />

      <div class="country-info">
        <h2 class="country-name">${e.name}</h2>
        <p><strong>Population:</strong>${e.population}</p>
        <p><strong>Region:</strong> ${e.region}</p>
        ${e.capital ? `<p><strong>Capital:</strong> ${e.capital}</p>` : ''}
      </div>
    </article>`
    })
    document.querySelector('.countries').innerHTML = html
    showCountryInfo();
})
function showCountryInfo() {
    document.querySelectorAll('.country-card').forEach(card=>{
        card.addEventListener('click',()=>{
            const countrytName = card.dataset.productName.toLowerCase()
            const country = data.find(country=>country.alpha2Code.toLowerCase() === countrytName)
            if(!country) {return}
            cartInfo(country)
        })
    })
}
function cartInfo(result) {
    let html = ''
    html+=`<div class="country-detail">

  <!-- Back button -->
  <button class="back-btn">← Back</button>

  <!-- Content -->
  <div class="detail-content">

    <!-- Flag -->
    <img
      src="${result.flags.svg}"
      alt="Belgium flag"
      class="detail-flag"
    />

    <!-- Info -->
    <div class="detail-info">
      <h2>${result.name}</h2>

      <div class="info-columns">
        <div>
          <p><strong>Native Name:</strong> ${result.nativeName}</p>
          <p><strong>Population:</strong>${result.population}</p>
          <p><strong>Region:</strong>${result.region}</p>
          <p><strong>Sub Region:</strong> ${result.subRegion}</p>
     ${result?.capital ? `<p><strong>Capital:</strong> ${result.capital}</p>` : ''}

        </div>

        <div>
          <p><strong>Top Level Domain:</strong> .be</p>
          <p><strong>Currencies:</strong> ${result.currencies[0].code}</p>
          <p><strong>Languages:</strong> ${result.languages[0].name}</p>
        </div>
      </div>

     <div class="borders">
  <span><strong>Border Countries:</strong></span>
  ${(result.borders || []).map(border =>`<button>${border}</button>`).join('')}
</div>
    </div>
    </div>
</div>
`
document.querySelector('.countries').innerHTML = html
}
showCountryInfo();
document.querySelector('.countries').addEventListener('click',(e)=>{
    if(!e.target.classList.contains('back-btn')) {return}
    updatePage();
    showCountryInfo();
});
document.querySelector('select').addEventListener('change',()=>{
    const materik = document.querySelector('select').value
    const updatedCountry = filt.filter(object => object.region === materik)
    let html = ''
    updatedCountry.forEach((country)=>{
         html+=`<article data-product-name="${country.alpha2Code}" class="country-card">
      <img 
        src="${country.flags.svg}" 
        alt="Germany flag"
        class="country-flag"
      />

      <div class="country-info">
        <h2 class="country-name">${country.name}</h2>
        <p><strong>Population:</strong>${country.population}</p>
        <p><strong>Region:</strong> ${country.region}</p>
        ${country.capital ? `<p><strong>Capital:</strong> ${country.capital}</p>` : ''}
      </div>
    </article>`
    })
    document.querySelector('.countries').innerHTML = html
    showCountryInfo()
})
}
getData();

//color switch
function colorModeSwitch() {
    document.querySelector('body').classList.toggle('light-mode');
     document.querySelector('header').classList.toggle('light-modeh')
}
document.querySelector('.theme-toggle').addEventListener('click',()=>{
    colorModeSwitch();
})