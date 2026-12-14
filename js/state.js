import {
    generatePlanningId,
    isPlanningIdAvailable,
    getWeddings,
    createWedding,
    getWeddingById
  } from "./storage.js";
  
      let weddingState = null;
      let originalState = null;

      function logIn(id) {
        if (!id) {
          return console.error("Please enter a Planning ID.");
        }
      
        if (isPlanningIdAvailable(id)) {
          // Show options to correct the ID or create a wedding plan.
          return console.error("wrong Id ");;
        }
      
        getWeddingDetails(id);
      }

      function getWeddingDetails(planningId) {
        weddingState = getWeddingById(planningId);
      
        if (weddingState === null) {
          return false;
        }
      
        originalState = structuredClone(weddingState);
        
        console.log("Wedding details retrieved:", weddingState);
        console.log("Original state initialized:", originalState);
        return true;
      }

      function compareStates(collectionName) {
        if (JSON.stringify(weddingState[collectionName]) !==
        JSON.stringify(originalState[collectionName])) {
            originalState[collectionName] = weddingState[collectionName];
          
          return true
        }else{
            return false
        }
      }



      export { logIn, getWeddingDetails };