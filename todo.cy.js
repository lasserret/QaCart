import Auth from '../API/auth'                                          //Importation de la classe Auth pour gérer l'authentification
import Todo from '../API/todo'                                          //Importation de la classe Todo pour gérer les opérations CRUD sur les tâches

const auth = new Auth()                                                 //Création d'une instance de la classe Auth pour pouvoir utiliser ses méthodes
const todo = new Todo()                                                 //Création d'une instance de la classe Todo pour pouvoir utiliser ses méthodes

describe('Todo API / new, mod et delete ', () => {                      //Définition d'une suite de tests pour l'API Todo qui inclut la création, la modification et la suppression de tâches

  let token                                                             //Déclaration d'une variable pour stocker le token d'authentification
  let todoId                                                            //Déclaration d'une variable pour stocker l'ID de la tâche créée

  beforeEach(() => {                                                    //Avant chaque test, on effectue une connexion pour obtenir un token d'authentification

    auth.login().then((response) => {                                   //Appel de la méthode login de l'instance auth pour se connecter et obtenir un token

      token = response.body.access_token                                //Stockage du token d'authentification dans la variable token pour l'utiliser dans les tests suivants

    })
  })

  it('POST - Créer une tache ', () => {                                 //Définition d'un test pour la création d'une tâche 

    todo.createTodo(token, 'Mangez des pommes').then((res) => {         //Appel de la méthode createTodo de l'instance todo pour créer une nouvelle tâche avec le token d'authentification et le contenu de la tâche

      expect(res.status).to.eq(201)                                     //Vérification que le statut de la réponse est 201 (Created) pour confirmer que la tâche a été créée avec succès

      expect(res.body).to.have.property('item', 'Mangez des pommes')    //Vérification que la réponse contient une propriété 'item' avec la valeur 'Mangez des pommes' pour confirmer que le contenu de la tâche est correct

      todoId = res.body._id                                             //Stockage de l'ID de la tâche créée dans la variable todoId pour l'utiliser dans les tests suivants

      cy.log('Todo créé, id :', todoId)                                 // Affichage dans les logs de Cypress de l'ID de la tâche créée pour référence dans les tests suivants

    })
  })

  it('PUT - Modifier la tache ', () => {                                //Définition d'un test pour la modification d'une tâche

    todo.createTodo(token, 'Mangez des fruits').then((res) => {         //Appel de la méthode createTodo pour créer une nouvelle tâche avant de la modifier, avec le token d'authentification et le contenu de la tâche

      todoId = res.body._id                                             //Stockage de l'ID de la tâche créée dans la variable todoId pour l'utiliser dans la modification

      todo.updateTodo(token, todoId, 'Mangez des côtes de boeufs').then((resUpdate) => {        //Appel de la méthode updateTodo pour modifier la tâche créée, en utilisant le token d'authentification, l'ID de la tâche et le nouveau contenu de la tâche

        expect(resUpdate.status).to.eq(200)                                                     //Vérification que le statut de la réponse est 200 (OK) pour confirmer que la tâche a été modifiée avec succès

        expect(resUpdate.body).to.have.property('item', 'Mangez des côtes de boeufs')           //Vérification que la réponse contient une propriété 'item' avec la nouvelle valeur pour confirmer que le contenu de la tâche a été modifié correctement

        expect(resUpdate.body).to.have.property('isCompleted', true)                            //Vérification que la réponse contient une propriété 'isCompleted' avec la valeur true pour confirmer que la tâche a été marquée comme complétée

      })
    })
  })

  it('DELETE et GET - Supprimer et valider', () => {                    //Définition d'un test pour la suppression d'une tâche et la validation de sa suppression

    todo.createTodo(token, 'Todo à supprimer').then((res) => {          //Appel de la méthode createTodo pour créer une nouvelle tâche avant de la supprimer, avec le token d'authentification et le contenu de la tâche

      todoId = res.body._id                                             //Stockage de l'ID de la tâche créée dans la variable todoId pour l'utiliser dans la suppression 

      todo.deleteTodo(token, todoId).then((resDel) => {                 //Appel de la méthode deleteTodo pour supprimer la tâche créée, en utilisant le token d'authentification et l'ID de la tâche

        expect(resDel.status).to.eq(200)                                //Vérification que le statut de la réponse est 200 (OK) pour confirmer que la tâche a été supprimée avec succès   

        todo.getTodo(token, todoId).then((resGet) => {                  //Appel de la méthode getTodo pour tenter de récupérer la tâche supprimée, en utilisant le token d'authentification et l'ID de la tâche

          expect(resGet.status).to.eq(404)                              //Vérification que le statut de la réponse est 404 (Not Found) pour confirmer que la tâche a été supprimée et n'est plus accessible

          cy.log('Todo bien supprimé - 404 confirmé')                   // Affichage dans les logs de Cypress pour confirmer que la tâche a été supprimée et que le code 404 a été reçu lors de la tentative de récupération de la tâche supprimée
          
        })
      })
    })
  })
})