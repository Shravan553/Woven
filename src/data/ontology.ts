export type OntologyClass = {
  name: string; key: string; section: string; page: number; definition: string;
  attributes: { name: string; key: string; values: string[]; page: number }[];
};

export const sections = [
  { id: "general", title: "General Instructions", range: "01–10", pages: [1, 10], color: "#82b7ff", summary: "Annotation scope, geometry, temporal behavior, and glossary." },
  { id: "vehicles", title: "Vehicles", range: "11–99", pages: [11, 99], color: "#c5f467", summary: "Vehicle label classes, attributes, and cuboid guidance." },
  { id: "people", title: "Bicycles / Pedestrian", range: "100–156", pages: [100, 156], color: "#bc9aff", summary: "People, bicycles, motorcycles, and other human-scale mobility classes." },
  { id: "animals", title: "Animals", range: "157–164", pages: [157, 164], color: "#ffad7a", summary: "Large and small animal classes and their subclass labels." },
];

export const classes: OntologyClass[] = [
  { name: "Standard Vehicle", key: "Standard_Vehicle", section: "vehicles", page: 13, definition: "Covers common privately owned cars, vans, and small trucks.", attributes: [
    { name: "Brake Lights", key: "Brake_Lights", values: ["On", "Off", "Unknown"], page: 13 },
    { name: "Turn Signal", key: "Turn_Signal", values: ["Left", "Right", "Both", "None", "Unknown"], page: 13 },
    { name: "Headlights / Taillights", key: "Headlights_Taillights", values: ["On", "Off", "Unknown"], page: 13 },
    { name: "Open Door", key: "Open_Door", values: ["None", "Left", "Right", "Back", "All", "Left_Back", "Right_Back", "Left_Right"], page: 13 },
    { name: "Emergency Vehicle", key: "Emergency_Vehicle", values: ["Active", "Inactive", "False", "UnknownStatus"], page: 13 },
  ] },
  { name: "Large Vehicle", key: "Large_Vehicle", section: "vehicles", page: 13, definition: "Covers most trucks and buses.", attributes: [{ name: "Emergency Vehicle", key: "Emergency_Vehicle", values: ["Active", "Inactive", "False", "UnknownStatus"], page: 13 }] },
  { name: "Towed Object", key: "Towed_Object", section: "vehicles", page: 50, definition: "A trailer or member of another class that is being towed, or the back section(s) of an articulated vehicle.", attributes: [
    { name: "Towed by", key: "Towed_by", values: ["ID of towing vehicle"], page: 13 },
    { name: "Emergency Vehicle", key: "Emergency_Vehicle", values: ["Active", "Inactive", "False", "UnknownStatus"], page: 13 },
  ] },
  { name: "Other Vehicle", key: "Other_Vehicle", section: "vehicles", page: 68, definition: "Specialized or unusual vehicles.", attributes: [{ name: "Emergency Vehicle", key: "Emergency_Vehicle", values: ["Active", "Inactive", "False", "UnknownStatus"], page: 13 }] },
  { name: "School Bus", key: "School_Bus", section: "vehicles", page: 87, definition: "Buses with dedicated service for transporting students to and from school get a separate category due to their special legal status in most parts of the world.", attributes: [{ name: "Stop and do not pass", key: "Stop_and_do_not_pass", values: ["True", "False"], page: 13 }] },
  { name: "Pedestrian", key: "Pedestrian", section: "people", page: 104, definition: "People not in vehicles or riding a label class with a Rider Attribute.", attributes: [
    { name: "Pedestrian Pose", key: "Pedestrian_Pose", values: ["Standing", "Sitting", "Lying", "Unknown"], page: 102 },
    { name: "Emergency Personnel", key: "Emergency_Personnel", values: ["True", "False"], page: 102 },
    { name: "Traffic Flagger", key: "Traffic_Flagger", values: ["True", "False"], page: 102 },
  ] },
  { name: "Bicycle", key: "Bicycle", section: "people", page: 112, definition: "A non-motorized vehicle that is generally two-wheeled and is propelled by pedals.", attributes: [
    { name: "Action", key: "Action", values: ["Ridden", "Walked", "Racked", "Parked", "Other"], page: 102 },
    { name: "Turn Signal", key: "Turn_Signal", values: ["Left", "Right", "Both", "None", "Unknown"], page: 102 },
  ] },
  { name: "Wheeled Slow", key: "Wheeled_Slow", section: "people", page: 123, definition: "A broad category for objects with wheels that may be pushed, pulled, or ridden but do not fit into Bicycle or Motorcycle classes.", attributes: [{ name: "Action", key: "Action_wheeled_slow", values: ["Ridden", "Pushed", "Pulled", "Racked", "Parked", "Other"], page: 103 }] },
  { name: "Motorcycle", key: "Motorcycle", section: "people", page: 130, definition: "A motorized vehicle that only has 2 or 3 wheels and no doors or is not at least partially enclosed.", attributes: [
    { name: "Action", key: "Action", values: ["Ridden", "Walked", "Racked", "Parked", "Other"], page: 103 },
    { name: "Emergency Vehicle", key: "Emergency_Vehicle", values: ["Active", "Inactive", "False", "UnknownStatus"], page: 103 },
    { name: "Headlights / Taillights", key: "Headlights_Taillights", values: ["On", "Off", "Unknown"], page: 103 },
    { name: "Brake Lights", key: "Brake_Lights", values: ["On", "Off", "Unknown"], page: 103 },
    { name: "Turn Signal", key: "Turn_Signal", values: ["Left", "Right", "Both", "None", "Unknown"], page: 103 },
  ] },
  { name: "e-Scooter", key: "e_Scooter", section: "people", page: 142, definition: "A small lightweight mode of transportation that has a platform for standing on and generally 2 wheels.", attributes: [
    { name: "Action", key: "Action", values: ["Ridden", "Walked", "Racked", "Parked", "Other"], page: 103 },
    { name: "Headlights / Taillights", key: "Headlights_Taillights", values: ["On", "Off", "Unknown"], page: 103 },
    { name: "Brake Lights", key: "Brake_Lights", values: ["On", "Off", "Unknown"], page: 103 },
    { name: "Turn Signal", key: "Turn_Signal", values: [], page: 103 },
  ] },
  { name: "Other Pedestrian/Bicycle", key: "Other_Pedestrian_Bicycle", section: "people", page: 151, definition: "New or unusual human-powered or motorized devices not covered by another label class.", attributes: [{ name: "Action", key: "Action", values: ["Ridden", "Walked", "Racked", "Parked", "Other"], page: 104 }] },
  { name: "Void", key: "Void", section: "people", page: 155, definition: "Stationary objects whose appearance is similar to People, Bicycle or Wheeled Slow.", attributes: [] },
  { name: "Large Animal", key: "Large_Animal", section: "animals", page: 159, definition: "Animals greater than 1 meter tall or 50 kg, as shown in the Animals class overview.", attributes: [] },
  { name: "Small Animal", key: "Small_Animal", section: "animals", page: 161, definition: "Animals less than 1 meter tall or 50 kg but greater than 15 cm and 2 kg.", attributes: [{ name: "Sub Class S Animal", key: "Sub_Class_S_Animal", values: ["Cat", "Dog", "Kangaroo", "Other"], page: 159 }] },
];

export const relationships = [
  { from: "Towed Object", label: "Towed_by · object ID", to: "Towing vehicle", page: 13, note: "The Towed_by attribute links the towed object to the labeled object towing it." },
];
