class Auth {                      //Définition de la class Auth qui gère l'authentification

  login() {                       //Méthode de connexion qui envoie une requête POST pour obtenir un token d'accès

    return cy.request({           //Envoi d'une requête HTTP avec les paramètres suivants

      method: 'POST',
      url: 'https://qacart-todo.herokuapp.com/api/v1/users/login',

      body: {                     //Le corps de la requête contient les informations d'identification pour se connecter

        email: 'ola@quetal.com',  // email de ma session
        password: 'BlaBla123'     // Mot de passe de ma session

      }
    });
  }
}

export default Auth;              //Exportation de la classe Auth pour pouvoir l'utiliser dans d'autres fichiers