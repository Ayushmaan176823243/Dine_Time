import { collection, doc, setDoc } from "firebase/firestore";
import { carouselImages, slots } from "../store/restaurants";
import { db } from "./firebaseConfig";

const restaurantData = slots;

const uploadData = async () => {
  try {
    for (let i = 0; i < restaurantData.length; i++) {
      const restaurant = restaurantData[i];
      const docRef = doc(collection(db, "slot"), `slot_${i + 1}`);
      await setDoc(docRef, restaurant);
    }
    console.log("Data Restaurants uploaded successfully!");
  } catch (e) {
    console.error("Error uploading data", e);
  }
};

export default uploadData;
