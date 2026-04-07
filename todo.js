class Todo {                                                //Définition de la classe Todo

  createTodo(token, item) {                                 //Méthode pour créer une nouvelle tâche, paramètre : token d'authentification et contenu de la tâche

    return cy.request({                                     //Envoi d'une requête HTTP avec les paramètres suivants : 

      method: 'POST',
      url: 'https://qacart-todo.herokuapp.com/api/v1/tasks',

      headers: { Authorization: `Bearer ${token}` },        //Token d'authentification inclus dans les en-têtes de la requête pour autoriser l'accès à l'API 

      body: { item: item, isCompleted: false }              //Le corps de la requête contient le contenu de la tâche et un indicateur pour dire que la tâche n'est pas encore complétée

    })
  }

  updateTodo(token, id, item) {                             //Méthode pour modifier une tâche existante, prend en paramètre un token d'authentification, l'ID de la tâche à modifier et le nouveau contenu de la tâche   

    return cy.request({                                     //Envoi d'une requête HTTP avec les paramètres suivants

      method: 'PUT',
      url: `https://qacart-todo.herokuapp.com/api/v1/tasks/${id}`,

      headers: { Authorization: `Bearer ${token}` },        //Le token d'authentification est inclus dans les en-têtes de la requête pour autoriser l'accès à l'API

      body: { item: item, isCompleted: true }               //Le corps de la requête contient le nouveau contenu de la tâche et un indicateur pour dire que la tâche est maintenant complétée

    })
  }

  deleteTodo(token, id) {                                   //Méthode pour supprimer une tâche existante, prend en paramètre un token d'authentification et l'ID de la tâche à supprimer

    return cy.request({                                     //Envoi d'une requête HTTP avec les paramètres suivants

      method: 'DELETE',
      url: `https://qacart-todo.herokuapp.com/api/v1/tasks/${id}`,

      headers: { Authorization: `Bearer ${token}` }         //Le token d'authentification est inclus dans les en-têtes de la requête pour autoriser l'accès à l'API

    })
  }

  getTodo(token, id) {                                      //Méthode pour récupérer une tâche existante, prend en paramètre un token d'authentification et l'ID de la tâche à récupérer    
                                                            //Cette méthode est utilisée pour vérifier que la tâche a été supprimée en tentant de la récupérer après sa suppression, et en vérifiant que le code de statut de la réponse est 404 (Not Found) pour confirmer que la tâche n'est plus accessible
    return cy.request({                                     //Envoi d'une requête HTTP avec les paramètres suivants

      method: 'GET',
      url: `https://qacart-todo.herokuapp.com/api/v1/tasks/${id}`,

      headers: { Authorization: `Bearer ${token}` },        //Le token d'authentification est inclus dans les en-têtes de la requête pour autoriser l'accès à l'API

      failOnStatusCode: false                               //Option pour dire à Cypress de ne pas échouer automatiquement si le code de statut de la réponse est une erreur (par exemple 404), ce qui permet de vérifier manuellement le code de statut dans les tests

    })
  }
}

export default Todo;                                        //Exportation de la classe Todo pour pouvoir l'utiliser dans d'autres fichiers