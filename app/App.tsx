import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type taskType = {
    id: number,
    label: string;
    isCompleted: boolean;
}

export default function Index() {
   const [task, setTask] = useState<taskType>({
       id: Date.now(),
       label: "",
       isCompleted: false

   });
    const [tasks, setTasks] = useState<taskType []>([])

   const addTask = (task: taskType) => {
       if(Object.values(task).some((value) => !String(value).trim())) {return}
       setTasks((prevTasks) => {
           const isAlreadyExist = prevTasks.some((t) => t.label.toLowerCase() === task.label.toLowerCase());
           console.log(isAlreadyExist);
           if(isAlreadyExist) return prevTasks;
           return [...prevTasks, task]
       })
   } 


  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}
    >
      <View
        style={{
          backgroundColor: "#526968ff",
          flex: 1,
          padding: 20,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 20,
            color: "white",
          }}
        >
          My Todo App (TS)
        </Text>

        <View style={{
            backgroundColor: "#ccc",
            flexDirection: "row",
            borderRadius: 5,
            padding: 20
        }}>
            <TextInput onChangeText={(text) => {
                 setTask({
                   id: Date.now(),
                   label: text,
                   isCompleted: false
                 })
            }} style={{
                borderWidth: 2, 
                borderColor: "red",
                padding: 10,
                flex: 1,
                fontSize: 16,
                borderRadius: 5                           
            }} placeholderTextColor="white"  placeholder="Enter a task..." />
            
            <TouchableOpacity style={{
                 backgroundColor: "#007bff",
                 padding: 10,
                 marginLeft: 8,
                 borderRadius: 5

            }} onPress={() => addTask(task)}>
                <Text style={{
                    fontSize: 16,
                    fontWeight: "bold",
                    color: "white"
                }}> Add</Text>
            </TouchableOpacity>

        </View>
        
      </View>
    </SafeAreaView>
  );
}
