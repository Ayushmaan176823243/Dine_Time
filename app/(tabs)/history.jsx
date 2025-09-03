import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import {
  collection,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const History = () => {
  const [userEmail, setUserEmail] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  const db = getFirestore();

  const formatDate = (date) => {
    if (!date) return "N/A";

    // Firestore Timestamp object
    if (typeof date === "object" && date.toDate) {
      return date.toDate().toLocaleString();
    }

    // ISO string (old data)
    if (typeof date === "string") {
      return new Date(date).toLocaleString();
    }

    return "Invalid date";
  };

  useEffect(() => {
    const fetchUserEmail = async () => {
      const email = await AsyncStorage.getItem("userEmail");
      setUserEmail(email);
    };
    fetchUserEmail();
  }, []);

  useEffect(() => {
    if (!userEmail) return;

    const bookingCollection = collection(db, "bookings");
    const bookingQuery = query(
      bookingCollection,
      where("email", "==", userEmail),
      orderBy("date", "desc")
    );

    const unsubscribe = onSnapshot(
      bookingQuery,
      (snapshot) => {
        const bookingList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setBookings(bookingList);
        // console.log("Booking", bookings);

        setLoading(false);
      },
      (error) => {
        Alert.alert("Error", "Could not fetch bookings");
        console.log(error);

        setLoading(false);
      }
    );

    // Cleanup listener on unmount
    return () => unsubscribe();
  }, [userEmail]);

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-[#2b2b2b] justify-center items-center">
        <Text className="text-white">
          {" "}
          Please Sign In to View Your Booking History
        </Text>
        <TouchableOpacity
          onPress={() => router.push("/signin")}
          className="p-2 my-2 bg-[#f49b33]  text-black rounded-lg mt-10"
        >
          <Text className="text-lg font-semibold text-center">Sign In</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#2b2b2b]">
      {userEmail ? (
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View className="p-4 border-b border-[#f49b33]">
              <Text className="text-white">Restaurant: {item.restaurant}</Text>
              <Text className="text-white">Email: {item.email}</Text>
              <Text className="text-white">Date: {formatDate(item.date)}</Text>
              <Text className="text-white">Slot: {item.slot}</Text>
              <Text className="text-white">Guests: {item.guests}</Text>
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      ) : (
        <View className="flex-1 justify-center items-center">
          <Text className="text-lg font-semibold text-center">Loading...</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default History;
