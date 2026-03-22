//fonction pour ouvrir/fermer une question de la FAQ
function toggleFaq(element) {
    //on recupere l'element parent (le div.faq-item)
    var faqItem = element.parentElement;
    
    //si c'est deja ouvert on le ferme, sinon on l'ouvre
    if (faqItem.classList.contains('ouvert')) {
        faqItem.classList.remove('ouvert');
    } else {
        //d'abord on ferme tous les autres
        var tousLesFaqItems = document.querySelectorAll('.faq-item');
        tousLesFaqItems.forEach(function(item) {
            item.classList.remove('ouvert');
        });
        
        //puis on ouvre celui qu'on a cliqué
        faqItem.classList.add('ouvert');
    }
}


document.addEventListener('DOMContentLoaded', function() {
    console.log('Page Disney+ chargée !'); //pour voir dans la console

   
    var formulaire = document.querySelector('.formulaire-email');
    if (formulaire) {
        var inputEmail = formulaire.querySelector('input[type="email"]');
        var btnInscrire = formulaire.querySelector('.btn-inscrire');

        //verifier que l'email est valide quand on clique sur inscrire
        if (btnInscrire && inputEmail) {
            btnInscrire.addEventListener('click', function() {
                var email = inputEmail.value.trim();
                
                if (email === '') {
                    alert('Veuillez entrer votre adresse e-mail');
                    inputEmail.focus();
                    return;
                }
                
                if (!email.includes('@') || !email.includes('.')) {
                    alert('Veuillez entrer une adresse e-mail valide');
                    inputEmail.focus();
                    return;
                }
                
                alert('Redirection vers la page d\'inscription...');
            });
        }
    }

    var fleche = document.querySelector('.fleche-bas');
    if (fleche) {
        fleche.addEventListener('click', function() {
            window.scrollBy({
                top: 400,
                behavior: 'smooth'
            });
        });
        fleche.style.cursor = 'pointer';
    }
});
