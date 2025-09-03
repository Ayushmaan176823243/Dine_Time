import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { addDoc, collection } from "firebase/firestore";
import { Formik } from "formik";
import LottieView from "lottie-react-native";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { db } from "../../Config/firebaseConfig";
import validationSchema from "../../utils/guestFormSchema";

const FindSlots = ({
  date,
  selectedNumber,
  slots,
  selectedSlot,
  setSelectedSlot,
  restaurant,
}) => {
  const [slotsVisible, setSlotsVisible] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  const handlePress = () => {
    setSlotsVisible(!slotsVisible);
  };

  const handleBooking = async () => {
    const userEmail = await AsyncStorage.getItem("userEmail");
    const guestStatus = await AsyncStorage.getItem("isGuest");

    if (userEmail) {
      try {
        await addDoc(collection(db, "bookings"), {
          email: userEmail,
          slot: selectedSlot,
          date: date.toISOString(),
          guests: selectedNumber,
          restaurant: restaurant,
        });
        setShowSuccess(true);
      } catch (error) {
        console.error("Booking error:", error);
      }
    } else if (guestStatus === "true") {
      setFormVisible(true);
      setModalVisible(true);
    }
  };

  const handleSlotPress = (slot) => {
    let prevSlot = selectedSlot;
    if (prevSlot == slot) {
      setSelectedSlot(null);
    } else {
      setSelectedSlot(slot);
    }
  };

  const handleFormSubmit = async (values) => {
    try {
      await addDoc(collection(db, "bookings"), {
        fullName: values.fullName,
        slot: selectedSlot,
        date: date.toISOString(),
        guests: selectedNumber,
        phoneNumber: values.phoneNumber,
      });
      setModalVisible(false);
      setShowSuccess(true);
    } catch (error) {
      alert("Guest Booking Error", error);
    }
  };
  const handleCloseModel = () => {
    setModalVisible(false);
  };

  return (
    <View className="flex-1">
      <View className={`flex ${selectedSlot != null && "flex-row"}`}>
        <View className={`${selectedSlot != null && "flex-1"}`}>
          <TouchableOpacity onPress={handlePress}>
            <Text className="text-center text-lg font-semibold bg-[#f49b33] p-2 my-3 mx-2 rounded-lg ">
              Find slots
            </Text>
          </TouchableOpacity>
        </View>
        {selectedSlot != null && (
          <View className="flex-1">
            <TouchableOpacity onPress={handleBooking}>
              <Text className="text-center text-white text-lg font-semibold bg-[#f49b33] p-2 my-3 mx-2 rounded-lg ">
                Book slots
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      {slotsVisible && (
        <View className="flex-wrap flex-row mx-2 p-2 bg-[#474747] rounded-lg ">
          {slots.map((slot, index) => (
            <TouchableOpacity
              key={index}
              className={`m-2 p-4 bg-[#f49b33] rounded-lg items-center justify-center ${
                selectedSlot && selectedSlot !== slot ? "opacity-50" : ""
              }`}
              onPress={() => handleSlotPress(slot)}
              disabled={
                selectedSlot == slot || selectedSlot == null ? false : true
              }
            >
              <Text className="text-white font-bold">{slot}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Custom Alert Model with Lottie */}
      <Modal transparent={true} visible={showSuccess} animationType="fade">
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="w-72 bg-[#2b2b2b] rounded-2xl p-6 items-center">
            <LottieView
              source={require("../../assets/JsonIcon/Sucesso.json")}
              autoPlay
              loop={false}
              style={{ width: 120, height: 120 }}
            />
            <Text className="text-white text-lg font-semibold my-3">
              Booking Successful 🎉
            </Text>
            <TouchableOpacity
              onPress={() => setShowSuccess(false)}
              className="mt-2 px-6 py-2 bg-[#f49b33] rounded-lg"
            >
              <Text className="font-bold text-white">OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={modalVisible} transparent={true} animationType="slide">
        <View className="flex-1 bg-[#00000080] justify-end">
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={{ flex: 1 }}
          >
            <ScrollView
              contentContainerStyle={{
                flexGrow: 1,
                justifyContent: "flex-end",
              }}
              keyboardShouldPersistTaps="handled"
            >
              <View className="bg-[#474747] mx-4 rounded-t-lg p-4 pb-6">
                {formVisible ? (
                  <Formik
                    initialValues={{ fullName: "", phoneNumber: "" }}
                    validationSchema={validationSchema}
                    onSubmit={handleFormSubmit}
                  >
                    {({
                      handleChange,
                      handleBlur,
                      handleSubmit,
                      values,
                      errors,
                      touched,
                    }) => (
                      <View className="w-full">
                        <View>
                          <Ionicons
                            name="close-sharp"
                            size={30}
                            color={"#f49b33"}
                            onPress={handleCloseModel}
                          />
                        </View>

                        <Text className="text-[#f49b33] mt-4 mb-2">Name</Text>
                        <TextInput
                          className="h-10 border border-white text-white rounded px-2"
                          onChangeText={handleChange("fullName")}
                          onBlur={handleBlur("fullName")}
                          value={values.fullName}
                        />
                        {touched.fullName && errors.fullName && (
                          <Text className="text-red-500 text-xs mb-2">
                            {errors.fullName}
                          </Text>
                        )}

                        <Text className="text-[#f49b33] mt-4 mb-2">
                          Phone Number
                        </Text>
                        <TextInput
                          className="h-10 border border-white text-white rounded px-2"
                          onChangeText={handleChange("phoneNumber")}
                          onBlur={handleBlur("phoneNumber")}
                          value={values.phoneNumber}
                          keyboardType="phone-pad"
                        />
                        {touched.phoneNumber && errors.phoneNumber && (
                          <Text className="text-red-500 text-xs mb-2">
                            {errors.phoneNumber}
                          </Text>
                        )}

                        <TouchableOpacity
                          onPress={handleSubmit}
                          className="p-2 my-2 bg-[#f49b33] text-black rounded-lg mt-10"
                        >
                          <Text className="text-xl font-semibold text-center">
                            Submit
                          </Text>
                        </TouchableOpacity>
                      </View>
                    )}
                  </Formik>
                ) : (
                  <View>
                    <Text>Table Booked</Text>
                  </View>
                )}
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </View>
  );
};

export default FindSlots;
